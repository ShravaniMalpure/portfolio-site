# Redraws the charts for projects 02, 03 and 11 from their real output files.
# Usage: python scripts/make_charts.py "<path to Shravani Projects>" public/projects
import pandas as pd, json, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import sys
U=sys.argv[1].rstrip("/\\")+"/"; O=sys.argv[2].rstrip("/")+"/"
plt.rcParams.update({"font.size":10,"axes.spines.top":False,"axes.spines.right":False})
C="#2563eb"; G="#94a3b8"; R="#dc2626"
# 03 carriers
d=pd.read_csv(U+"03-opspulse/reports/outputs/q03_carrier_scorecard.csv").sort_values("on_time_pct")
f,a=plt.subplots(figsize=(7,3.8)); a.barh(d.carrier_name,d.on_time_pct,color=C)
for i,v in enumerate(d.on_time_pct): a.text(v+.1,i,f"{v:.1f}%",va="center")
a.set_xlim(85,100); a.set_xlabel("On-time delivery %"); a.set_title("OpsPulse: on-time rate by carrier (synthetic data)",loc="left",fontsize=11)
f.tight_layout(); f.savefig(O+"opspulse/01_carrier_on_time.png",dpi=140); plt.close()
d=pd.read_csv(U+"03-opspulse/reports/outputs/q04_hub_scorecard.csv").sort_values("on_time_pct")
f,a=plt.subplots(figsize=(7,3.8)); a.barh(d.hub_name,d.on_time_pct,color=[R if v<90 else C for v in d.on_time_pct])
for i,v in enumerate(d.on_time_pct): a.text(v+.1,i,f"{v:.1f}%",va="center")
a.set_xlim(80,100); a.set_xlabel("On-time delivery %"); a.set_title("OpsPulse: hub on-time rate, one hub stands out (synthetic)",loc="left",fontsize=11)
f.tight_layout(); f.savefig(O+"opspulse/02_hub_on_time.png",dpi=140); plt.close()
d=pd.read_csv(U+"03-opspulse/reports/outputs/q09_exception_pareto.csv")
f,a=plt.subplots(figsize=(7,3.8)); a.bar(range(len(d)),d.share_pct,color=C); a.set_xticks(range(len(d))); a.set_xticklabels([x.replace(" or ","/\n").replace(" ","\n",1) for x in d.reason_name],fontsize=7.5)
b=a.twinx(); b.plot(range(len(d)),d.cumulative_pct,color=R,marker="o"); b.set_ylim(0,105); b.spines["top"].set_visible(False)
a.set_ylabel("Share of failed attempts %"); b.set_ylabel("Cumulative %"); a.set_title("OpsPulse: failed-delivery reasons (Pareto, synthetic)",loc="left",fontsize=11)
f.tight_layout(); f.savefig(O+"opspulse/03_exception_pareto.png",dpi=140); plt.close()
# 02
d=pd.read_csv(U+"02-finsight/reports/outputs/q11_reconciliation_rate.csv"); d=d[d.currency=="INR"]
f,a=plt.subplots(figsize=(7,3.6)); a.bar(d.processor_id,d.recon_rate_count_pct,color=C)
for i,v in enumerate(d.recon_rate_count_pct): a.text(i,v+.1,f"{v:.1f}%",ha="center")
a.set_ylim(90,97); a.set_ylabel("Reconciled transactions %"); a.set_title("FinSight: reconciliation rate by processor, INR (synthetic)",loc="left",fontsize=11)
f.tight_layout(); f.savefig(O+"finsight/01_reconciliation_rate.png",dpi=140); plt.close()
d=pd.read_csv(U+"02-finsight/reports/outputs/q03_settlement_gap_summary.csv"); d=d[d.currency=="INR"].groupby("classification").txns.sum().sort_values()
d=d[d.index!="MATCHED_EXACT"]
f,a=plt.subplots(figsize=(7,4)); a.barh([x.replace("_"," ").title() for x in d.index],d.values,color=C)
for i,v in enumerate(d.values): a.text(v,i," {:,}".format(v),va="center",fontsize=8)
a.set_xlabel("Transactions"); a.set_title("FinSight: non-exact reconciliation outcomes, INR (synthetic)",loc="left",fontsize=11)
f.tight_layout(); f.savefig(O+"finsight/02_settlement_outcomes.png",dpi=140); plt.close()
# 11
d=pd.DataFrame(json.load(open(U+"11-data-quality-etl-toolkit/reports/quality_trend.json")))
col=[R if s=="FAILED" else C for s in d.status]
f,a=plt.subplots(figsize=(7.5,3.6)); a.bar(d.as_of.str[5:],d.rows_in,color=col)
a.set_ylabel("Rows received"); a.set_xlabel("Batch date (2026)"); a.set_title("Data quality toolkit: daily batches, failed batches in red (synthetic)",loc="left",fontsize=10.5)
plt.xticks(rotation=60,fontsize=8); f.tight_layout(); f.savefig(O+"dq-toolkit/01_batch_status.png",dpi=140); plt.close()
f,a=plt.subplots(figsize=(7.5,3.6)); a.bar(d.as_of.str[5:],d.quarantine_pct,color=col)
a.set_ylabel("Rows quarantined %"); a.set_xlabel("Batch date (2026)"); a.set_title("Data quality toolkit: quarantined rows per batch (synthetic)",loc="left",fontsize=10.5)
plt.xticks(rotation=60,fontsize=8); f.tight_layout(); f.savefig(O+"dq-toolkit/02_quarantine_rate.png",dpi=140); plt.close()
