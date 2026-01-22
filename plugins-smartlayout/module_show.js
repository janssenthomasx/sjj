/**
 * Module: module_show
 * Original ID: show
 */

function(e) {

    this.initResizableWidgets(e),
    this._$(".snapshotresizable").show(),
    this._$(".decorateline").show(),
    this.setRatio(e),
    site.signalWindowResizeEnd.listen(this.windowResizeHandler, this),
    a.default.show()
}
