# Borealis is an opinionated NixOS base config that you can import in your own flake!

You get preconfigured apps and a configuration that is speedy and highly secure!

![Borealis desktop](hero.avif "wide")

**If you're using an agent:** point it toward `https://raw.githubusercontent.com/AmazinAxel/borealis/main/AGENTS.md` for a guided setup - it can even set up Borealis for you!

## Create a flake (if you don't have one already)

```fish
mkdir -p ~/Projects/flake; cd ~/Projects/flake
nix flake init -t github:AmazinAxel/borealis
nixos-generate-config --show-hardware-config > hardware-configuration.nix
```

The Borealis template gives you `flake.nix` and `host.nix`:

```nix
# flake.nix
modules = [
  borealis.nixosModules.laptop # or desktop if you don't want laptop-related features like battery, power profiles or bluetooth
  borealis.nixosModules.discord # apps, like this!!
  ./hardware-configuration.nix # you need this!!! Borealis does NOT supply this, since it's specific to your computer!
  ./host.nix
];
```

```nix
# host.nix
{
  borealis.user = "me"; # set your username here!
  users.users.me.initialHashedPassword = "..."; # paste the output of mkpasswd here (and rename "me"!)
  networking.hostName = "nixos";
  time.timeZone = "America/Los_Angeles";
  programs.git.config.user = { name = "Me"; email = "me@example.com"; };
}
```

You should also set `borealis.flake` which is where your flake is that is used by [`nde`](/docs/borealis/deploying), or you can just have your flake in `~/Projects/flake`. If you don't configure this properly you can fall back to a traditional nixos-rebuild command!

Then pick a [profile](/docs/borealis/profiles) and add some [apps](/docs/borealis/apps). You can also review every setting in [Options](/docs/borealis/options)!

## Set your password

**This is important!! There is no default password so your account will be locked if you don't set one!!** If you skip this, you won't be able to log in at all!

Run `mkpasswd`, type the password you want, and paste what it gives you into `initialHashedPassword` before you rebuild. You can always change it later with `passwd`!

## Rebuild after you're done with everything

```fish
sudo nixos-rebuild switch --flake .#nixos
```

Rename nixos to your chosen host. After that, you should deploy with `nde` (short for **n**ix **de**ploy). See [Deploying](/docs/borealis/deploying)
