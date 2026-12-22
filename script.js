// Keeps the camera inside the room and outside the chair
AFRAME.registerComponent('stay-inside', {
  tick: function () {
    const p = this.el.object3D.position;
    p.x = Math.max(-2.2, Math.min(2.2, p.x));
    p.z = Math.max(-3.7, Math.min(-0.2, p.z));

    // Chair area: push out through the nearest side
    const dx = p.x - 1.5, dz = p.z + 2, r = 0.7;
    if (Math.abs(dx) < r && Math.abs(dz) < r) {
      if (Math.abs(dx) > Math.abs(dz)) p.x = 1.5 + (dx < 0 ? -r : r);
      else p.z = -2 + (dz < 0 ? -r : r);
    }
  }
});
