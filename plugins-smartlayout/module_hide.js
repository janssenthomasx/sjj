/**
 * Module: module_hide
 * Original ID: hide
 */

function() {

    this.destroyResizableWidgets(),
    this._$(".snapshotresizable").hide(),
    this._$(".decorateline").hide(),
    site.signalWindowResizeEnd.unlisten(this.windowResizeHandler, this),
    a.default.hide()
}
