#!/usr/bin/env bash
# One-shot download of every remote image referenced in the codebase.
# Run from repo root: bash scripts/download-images.sh
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IMG="$ROOT/public/images"
mkdir -p "$IMG/showcase" "$IMG/home" "$IMG/tunnel"

fetch() {
  local url="$1"
  local out="$2"
  if [ -f "$out" ]; then
    echo "skip $out"
    return
  fi
  echo "get  $out"
  curl -sSL -o "$out" "$url"
}

# --- ImageShowcase (per inner page) ---
declare -a SHOWCASE=(
  "photo-1600880292089-90a7e086ee0c"   # about
  "photo-1556761175-5973dc0f32e7"      # contact
  "photo-1461749280684-dccba630e2f6"   # developers
  "photo-1573497019940-1c28c88b4f3e"   # faq
  "photo-1516035069371-29a1b244cc32"   # marketplace/creators
  "photo-1524824267900-2fa9cbf7a506"   # marketplace/vendors
  "photo-1522202176988-66273c2fd55f"   # onboarding
  "photo-1551288049-bebda4e38f71"      # platform/analytics
  "photo-1552664730-d307ca884978"      # platform/campaign-management + Ecosystem
  "photo-1492691527719-9d1e07e534b4"   # platform/content-creative
  "photo-1450101499163-c8848c66ca85"   # platform/contracts
  "photo-1493612276216-ee3925520721"   # platform/creator-discovery
  "photo-1522071820081-009f0129c71c"   # platform/how-it-works
  "photo-1441986300917-64674bd600d8"   # platform/marketplace
  "photo-1506784926709-22f1ec395907"   # platform/opportunities
  "photo-1497215728101-856f4ea42174"   # platform (hub)
  "photo-1554224155-6726b3ff858f"      # platform/payments
  "photo-1579621970588-a35d0e7ab9b6"   # pricing
  "photo-1481627834876-b7833e8f5570"   # resources
  "photo-1533750349088-cd871a92f312"   # solutions/advertisers
  "photo-1600880292203-757bb62b4baf"   # solutions/agencies + Ecosystem
  "photo-1517245386807-bb43f82c33c4"   # solutions/influencers
  "photo-1521737604893-d14cc237f11d"   # solutions/publishers + SolutionsSplit
  "photo-1478720568477-152d9b164e26"   # solutions/vendors
  "photo-1504384308090-c894fdcc538d"   # whats-new
)
for id in "${SHOWCASE[@]}"; do
  fetch "https://images.unsplash.com/${id}?q=80&w=2400&auto=format&fit=crop" "$IMG/showcase/${id}.jpg"
done

# --- Homepage components ---
declare -A HOME=(
  ["photo-1544005313-94ddf0286df2"]="w=700&q=70"  # CreatorShowcase
  ["photo-1507003211169-0a1dd7228f2d"]="w=700&q=70"
  ["photo-1531123897727-8f129e1688ce"]="w=700&q=70"
  ["photo-1500648767791-00dcc994a43e"]="w=700&q=70"
  ["photo-1611926653458-09294b3142bf"]="w=800&q=70"  # Ecosystem (unique)
  ["photo-1492724441997-5dc865305da7"]="w=800&q=70"  # Ecosystem (unique)
  ["photo-1451187580459-43490279c0fa"]="w=2200&q=70" # TradingRoutes
)
for id in "${!HOME[@]}"; do
  qs="${HOME[$id]}"
  fetch "https://images.unsplash.com/${id}?auto=format&fit=crop&${qs}" "$IMG/home/${id}.jpg"
done

# --- Gallery tunnel default frames ---
declare -A TUNNEL=(
  ["f8b3688c-11d0-425c-0b6f-66f133322c00"]=""
  ["c083d83a-f5a4-4434-989f-4eaa9bbe7500"]=""
  ["12e8b0be-f114-4134-1ab7-53116bfc2800"]=""
  ["b14ae2a2-1116-4a7f-0a18-1d74c4a46f00"]=""
  ["babdb603-8b5b-4520-58d6-240a34463c00"]=""
)
for id in "${!TUNNEL[@]}"; do
  fetch "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/${id}/w=800" "$IMG/tunnel/${id}.jpg"
done

echo "done"
