# Mesh

Likely one of the coolest things about Borealis!

The `mesh` module links your hosts and phones over WireGuard, securely! It's like Tailscale but much more efficient, lightweight and faster since it entirely uses the kernel wireguard.

Some of its features:

- Hosts on the same network connect directly and find each other on their own!
- Everything else goes through a **hub** which is one host reachable from anywhere (a public address or a UDP tunnel from something like Playit)
- Laptops and desktops can send all their traffic out through the hub as a VPN in case some additional privacy away from home is needed
- For security, ssh and mesh-only services (like the [build host's](/docs/borealis/options#borealis-buildhost-text) cache or [Valent](/docs/borealis/valent)) are reachable over the mesh only! No external actors can even reach some of your most vulnerable system access.

## Setup

Put the same mesh config in every host (a shared file in your flake works well!)

```nix
borealis.mesh = {
  hub = "server";                  # reachable from anywhere, maybe always on
  externalInterface = "eth0";      # the hub's internet interface for the VPN
  keysFile = ./mesh-keys.json;     # filled in by the mesh-* commands for you!
  peers = { # EXAMPLES!!
    server  = { id = 1; endpoint = "203.0.113.7"; };
    desktop = { id = 2; trusted = true; };
    laptop  = { id = 3; trusted = true; };
    pi      = { id = 4; openPorts = [ 8080 ]; };
    phone   = { id = 5; mobile = true; trusted = true; };
  };
};
```

| Peer option                 | Default                 | Meaning                                                                                                                |
| --------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `id`                        | required                | A number from 1 to 254, unique in the mesh                                                                             |
| `trusted`                   | `false`                 | May connect to other hosts (ssh in, use the VPN). Untrusted hosts like servers can only answer, and reach `openPorts`  |
| `openPorts`                 | `[ ]`                   | TCP ports on this host that any peer may open                                                                          |
| `ports`                     | `null`                  | For trusted hosts - only let it reach these TCP ports on the others (by default it can reach all of them)              |
| `roams`                     | `false`                 | For laptops - untrusted hosts (the hub too!) aren't told which network it's on                                         |
| `lan`                       | `true`                  | Set to `false` for a host that's never on your home network, like a VPS                                                |
| `endpoint`                  | `null`                  | For the hub only - this is its public address or hostname                                                              |
| `endpoints.{mesh,hub,exit}` | endpoint + default port | For hub only - set these instead of `endpoint` if it's behind a UDP tunnel (set `hub` and `exit`, leave `mesh` unset!) |
| `mobile`                    | `false`                 | A phone using the WireGuard app                                                                                        |

<br>

| Mesh option         | Default  | Meaning                                                                                                |
| ------------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `hub`               | required | The peer reachable from anywhere                                                                       |
| `externalInterface` | `null`   | The hub's internet interface where VPN traffic exits, hub requirement!                                 |
| `keysFile`          | `null`   | Set to `./mesh-keys.json` at your flake root                                                           |
| `presharedKeys`     | `null`   | Quantum-resistant keys, see [below](#preshared-keys)                                                   |
| `rosenpass`         | `false`  | Fresh quantum-resistant keys every two minutes, see [below](#rosenpass-on-top-borealis-mesh-rosenpass) |
| `rosenpassKeys`     | `null`   | Set to `./rosenpass-keys` at your flake root                                                           |
| `rosenpassStrict`   | `false`  | Never relay with only the static key, see [below](#strict)                                             |
| `sealRelay`         | `"off"`  | Encrypt relayed traffic so even the hub can't read it, see [below](#sealed-relay)                      |
| `moshServer`        | `false`  | Lets your trusted hosts use `mosh` on this host, great for laggy connections!                          |
| `phoneDns`          | `[ ]`    | DNS servers (then search domains) your phones use on the mesh                                          |

## Adding hosts

Add the host to `peers`, then from a desktop:

- `mesh-enroll [host...]`: for hosts that are already running, it records their keys and redeploys the mesh
- `mesh-provision <host> <root>`: for a new host before its first boot, just pass its mounted `/persist` (for example the SD card) and it will join the mesh as soon as it boots

If a host shows up with a different key than the one already recorded, both ask you before replacing it. Only say yes if you reinstalled that host yourself! Otherwise keep the old key and take a look at that host, since a hacked one could be posing with someone else's key.

## Phones

Add the phone to `peers` with `mobile = true` and deploy. Then run `mesh-phone <phone>` and scan the QR code in the WireGuard app and press Enter. The hub is redeployed with the phone's key.

## Removing a host

**Lost a device?** Run `mesh-revoke -l <host>` right away! It cuts it off everywhere in seconds without deploying anything.

`mesh-revoke <host>...` cuts it off too, but also drops its key and redeploys everyone else. It tells you if any offline hosts still trust it, so deploy those when they're back! You should also remove it from `peers`. If it was a non-phone host you should also follow the steps to replace the shared gossip secret.

## Preshared keys

Preshared keys add a second key per pair of hosts that protects against stolen devices at no speed cost to you! Each host only holds the keys for its own links, and the master seed stays on your trusted desktops!!

| Command                                   |                                                 |
| ----------------------------------------- | ----------------------------------------------- |
| `mesh-psk init`                           | Create the seed on this desktop                 |
| `mesh-psk copy <desktop>`                 | Give another trusted desktop the seed           |
| `mesh-psk push [-e epoch] [host...]`      | Send every host (or the named ones) its keys    |
| `mesh-psk write [-e epoch] <host> <root>` | Write a host's keys onto its mounted `/persist` |

### Turning them on

**For the rest of this document, please direct your agent to this doc page and help you set it up. There are many mistakes I have personally made which locked me out of my devices while setting up the mesh, and I spent many hours trying to recover my mesh connections. The remaining part of this document is left as generated, not to be read by a human like you!**

Two hosts only connect when both have the key, so every host has to switch at the same time. Never turn them on with a `switch` deploy: the first host to switch would lose its links mid-deploy.

1. Deploy with `presharedKeys` still unset, so your desktops get `mesh-psk`.
2. On a desktop: `mesh-psk init`, and optionally `mesh-psk copy <second desktop>`.
3. `mesh-psk push` with every host online. Nothing changes yet.
4. Set `borealis.mesh.presharedKeys = 1;`.
5. `nde -a -r`: every host gets the new config first, then all reboot into it together.
6. `mesh-phone <phone>` for each phone.
7. Check with `sudo wg show all preshared-keys`: every peer has a key, never `(none)`.

### Replacing every key

After losing a desktop that held the seed (or any time): if the seed may be compromised, run `sudo rm /var/lib/wireguard/psk-seed; mesh-psk init` and `mesh-psk copy` again. Then `mesh-psk push -e 2` (one more than the current number), set `presharedKeys = 2`, run `nde -a -r`, and `mesh-phone` each phone.

A lost host that never held the seed only needs `mesh-revoke`: it only had its own links' keys, and they stop working with it.

## Rosenpass on top (`borealis.mesh.rosenpass`)

The static pair keys above stop someone who records traffic today from reading it later with a quantum computer, as
long as the seed that derives them stays secret. Rosenpass removes that last condition: every two minutes each pair
runs a post-quantum key exchange (Classic McEliece + ML-KEM) and the result becomes the pair's WireGuard preshared
key. Recorded traffic then stays sealed even against someone who later steals the seed, a host's disk or every key in
the mesh (forward secrecy). Speed: none on the data path; one exchange of about 1 KB per pair every two minutes.

### Design

- **Keys:** each host makes its own Rosenpass key pair on the first deploy with `rosenpass = true`
  (`mesh-rosenpass-key.service`: `/var/lib/wireguard/rosenpass/secret`, root 0600, and `public`, 524 KB, 0644, on
  /persist). The public keys go in the flake (`rosenpassKeys = ./rosenpass-keys`, `<host>.pk`, via `mesh-rp collect`).
  No seed, nothing shared: a stolen host gives away only its own identity, and no recorded traffic.
- **Mixed, not replaced:** the pair's static key goes into every exchange (Rosenpass's preshared key), so the result is
  never weaker than the static key alone, even if Rosenpass itself had a flaw.
- **Which pairs:** a pair runs it once both hosts' public keys are in the flake. The hub with every host, a trusted
  host with every host. Never two untrusted hosts (they can't reach each other anyway) or a phone (the stock WireGuard
  app has no Rosenpass): those keep the static key.
- **Path:** inside the mesh, to the peer's relay address on UDP 51823 (wg0 while direct, else through the hub). No new
  port on the internet or the LAN, no new playit tunnel. Exactly one side opens each pair's exchange (two at once left
  the ends with different keys): every host toward the hub, a trusted host toward an untrusted one, and between two
  trusted hosts the one with the lower `id`. The other side only answers. The hub takes these packets only from hosts
  with a Rosenpass key, a few per second each.
- **One bad peer stays one bad peer:** a peer Rosenpass can't load (no static key pushed yet, a damaged or duplicate
  `.pk`) is left out and keeps the static key; the others run on. Two hosts with the same public key fail the build.
- **Never strands a host:** `mesh-rosenpass` (rosenpass plus `apps/mesh-rosenpass.sh`) sets every mesh peer's key:
  the pair's Rosenpass key while one is fresh, the static key otherwise. Fresh means made within 3 minutes by the boot
  clock, so a laptop waking from sleep drops to the static key at once, as its peers did while it slept. Rosenpass's own
  behavior (a random key after 3 minutes without an exchange, which would kill the link and, inside the mesh, the next
  exchange too) is overridden. A host that is offline, not yet deployed, or without Rosenpass simply keeps the static
  keys with everyone, which still handshake.
- **Short hiccups, never a stuck link:** when one end loses its Rosenpass key while the other still holds it, the pair
  can't handshake until the other end's key ages out: at most about 3 minutes. That happens after one host reboots
  (its peers held the pair's key). A whole-mesh `nde -a -r` reboots everyone together, so no pair waits. Restarting
  `mesh-rosenpass` doesn't count, it remembers which keys are still good, and neither does a deploy that recreates a
  mesh interface or restarts networkd: the service puts the current keys back within seconds.
- **Hardening:** runs as a dynamic user with only CAP_NET_ADMIN (for `wg set`), which Rosenpass itself doesn't get; the
  secret key and the static keys are passed as credentials, Rosenpass keys only in its 0700 runtime directory (RAM).

### Commands

- `mesh-rp collect [host...]` (a desktop or the build host): copy each host's public key into
  `rosenpass-keys/` on the build host's checkout (git add -N), then commit and `nde -a`. It refuses a key another host
  already has, and asks before replacing one that changed (yes only for a host you reinstalled).
- `mesh-rp status`: this host's peers, `pq` (fresh Rosenpass key), `static` (fallback) or `unknown` (just started,
  settles within 3 minutes), and the service's recent log.

### Rollout

Needs the static keys on first (above). Every step is a plain switch: a pair changes keys only when both ends have
both public keys, and then both change in the same exchange.

1. Set `borealis.mesh.rosenpass = true;` and `rosenpassKeys = ./rosenpass-keys;` (the directory in git, empty but for
   a README), `nde -a`. Each host makes its key pair; nothing changes on the wire.
2. `mesh-rp collect`, commit `rosenpass-keys/` on the build host, `nde -a`. Pairs start exchanging as each host
   switches. A host that was offline keeps the static keys until you collect and deploy it.
3. Check: `mesh-rp status` on a few hosts shows `pq` for each peer that has a key.

Turning it off: `rosenpass = false`, then `nde -a -r` (reboot everyone together, so no pair is left holding a Rosenpass
key that its other end dropped).

A new host: `mesh-provision`/`mesh-enroll` as usual; it makes its key on first boot. Then `mesh-rp collect <host>`,
commit, `nde -a`. A lost host: `mesh-revoke` also deletes its `.pk`; nothing to rotate. New epoch of the static keys:
as above; Rosenpass restarts with the new keys on the same reboot.

### Strict

`rosenpassStrict = true` (needs `sealRelay = "on"`) on the sealed relay a pair without a fresh Rosenpass key gets no
working key at all instead of the static one, so relayed traffic never runs on the static key alone!
However, two hosts that only reach each other over the relay are cut off while Rosenpass can't exchange. But the direct links (`wg0`), `wg1` and the exit keep the static fallback, so a host on the same network stays reachable for recovery

## Sealed relay

Without a direct link, traffic between two hosts goes through the hub, which could read it. `sealRelay` puts it in a
second WireGuard tunnel (`wgr`) inside `wg1` with the pair's own keys so the hub can only pass it on or drop it (it protects it from pretending like its another host)

You must run:

1. `sealRelay = "ready";`, `nde -a`: every host makes `wgr` and accepts it, but still sends as before
2. Check that every host has it (`ip link show wgr`) and then `sealRelay = "on";` to deploy the trusted hosts first, then
   `nde -a`. From then on hosts refuse relayed traffic from each other that isn't sealed!

#### A host that missed the rollout

It still runs without keys, so the others refuse it. From a trusted desktop on the same network:

1. `sudo wg set wg0 peer <its public key> preshared-key /dev/null`, here and on the build host.
2. `mesh-psk push <host>`, then `nde -r <host>`.
3. `sudo systemctl restart systemd-networkd` here and on the build host.

For a server off your network, deploy it through a connection outside the mesh (the provider's console, for example).
