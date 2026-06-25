#!/bin/bash
set -euo pipefail

# Enlaza bibliotecas NVIDIA del host montadas en /host-lib64.
if [ -d /host-lib64 ]; then
  for lib in /host-lib64/libnvidia*.so*; do
    [ -e "$lib" ] || continue
    nombre=$(basename "$lib")
    destino="/usr/lib64/${nombre}"
    if [ ! -e "$destino" ]; then
      ln -sf "$lib" "$destino"
    fi
  done
fi

exec "$@"
