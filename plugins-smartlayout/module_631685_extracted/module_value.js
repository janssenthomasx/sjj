/**
 * Module: module_value
 * Original ID: value
 */

function() {

    this._signalHook.listen(this._menuPlugin.signalPopulateCustomizedItems, this.onPopulateRightmenuCustomized).listen(this._propertyBarPlugin.signalPopulatePropertyBar, this.onPopulatePropertyBar).listen(this.cmdMgr.signalCommandStarted, this.createRoomCommandBegin).listen(this.cmdMgr.signalCommandTerminating, this.createRoomCommandEnd).listen(this._app.signalDocumentClosing, this.createRoomCommandEnd)
}
