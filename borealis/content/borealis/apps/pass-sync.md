# pass-sync

Syncs your [pass](https://www.passwordstore.org/) password store with its git remote safely! Just run:

```fish
pass-sync
```

It pulls then pushes your own commits to the store. Usually you don't need to do this since Flurry runs `pass-sync` on its own after you [save a password](/docs/flurry/menus#save-a-password-ctrl-mod-p).

## Setup

1. Add your key's fingerprint from `gpg --fingerprint`:

   ```nix
   borealis.passSync.signers = [ "0123456789ABCDEF0123456789ABCDEF01234567" ];
   ```

2. After deploying run this once on each host:

   ```fish
   pass init (cat ~/.password-store/.gpg-id)
   ```
