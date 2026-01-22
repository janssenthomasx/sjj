/**
 * Module: module_value
 * Original ID: value
 */

function(e) {

    for (var t = d.HSApp.App.getApp().floorplan, n = t.scene.rootLayer; n;) e(n),
    n = n.next;
    for (n = t.scene.rootLayer.prev; n;) e(n),
    n = n.prev
}
