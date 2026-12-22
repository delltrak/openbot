### Fixed

- On a Linux Wayland desktop, Computer Use clicks and typing work again after the desktop closes its
  Remote Desktop session, with no OpenBot restart. When an input times out after earlier input
  worked, OpenBot restarts the Computer Use driver one time, and the agent gets Computer Use back in
  its next turn.
