### Fixed

- On a self-hosted server in a Proxmox container, one agent that uses too much memory no longer fills
  the container. OpenBot now sets the memory limit of the agents from the memory of the container, also
  after you change its size. Before, the limit came from the memory of the Proxmox host, so it could be
  too high to act.
