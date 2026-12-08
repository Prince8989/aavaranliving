# US price calculator: landed cost + target margin. Run: python3 scripts/us-pricing.py
# Replace the assumptions below with real supplier and courier quotes, then update prisma/catalogue.ts.
FX=90.0                     # ₹ per US$ (assumed)
SIZES=[("5 × 8 ft",40,26),("6 × 9 ft",54,34),("8 × 10 ft",80,48),("9 × 12 ft",108,62)]  # sqft, chargeable kg (volumetric, folded)
SUPPLIER={"Agni / Neel":400,"Alankar":350}   # ₹/sqft ex-works Bhadohi (GST reclaimable on export under LUT)
SHIP_PER_KG=800             # ₹/kg DHL/FedEx express to US incl. fuel surcharge
PACK, PICKUP, DDP_FEE = 1500, 1000, 1500     # ₹ per rug
DUTY=0.18+0.0035            # US duty ~18% + MPF, on the price (DDP)
PAY=0.0354+0.01             # Razorpay 3% + 18% GST + ~1% FX spread
RETURNS=0.03                # damage/returns allowance
MARGIN=0.50
import math
def r(x): return int(math.ceil(x/100.0)*100-10)  # round up to $x90
for name,rate in SUPPLIER.items():
    print(name)
    for lab,sq,kg in SIZES:
        fixed_inr=sq*rate+PACK+PICKUP+kg*SHIP_PER_KG+DDP_FEE
        fixed=fixed_inr/FX
        pct=DUTY+PAY+RETURNS
        p=fixed/(1-MARGIN-pct); P=r(p)
        profit=P-fixed-P*pct
        at1200=(1200-fixed-1200*pct)/1200
        print(f"  {lab}: make ₹{sq*rate:,} ship ₹{kg*SHIP_PER_KG:,} fixed ${fixed:,.0f} | duty ${P*DUTY:,.0f} fees ${P*PAY:,.0f} returns ${P*RETURNS:,.0f} | price ${P:,} profit ${profit:,.0f} ({profit/P:.0%}) | margin@$1200 {at1200:.0%}")
