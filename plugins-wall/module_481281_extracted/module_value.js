/**
 * Module: module_value
 * Original ID: value
 */

function() {

    this.signalHook.listen(this.propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBar),
    this.signalHook.listen(this.catalogPlugin.signalItemClicked, this.onCatalogItemClick);
    var e = HSFPConstants.CommandType;
    this.cmdMgr.register(e.ApplyToWholeWall, c.CmdApplyToWholeWall),
    this.cmdMgr.register(e.ApplyToEntireRoom, u.CmdApplyToEntireRoom),
    this.cmdMgr.register(e.ResizeWallBoard, p.CmdResizeWallBoard),
    this.transManager.register(HSFPConstants.RequestType.ApplyWallBoard, d.ApplytoWholeWallBoardRequest),
    this.transManager.register(HSFPConstants.RequestType.ApplyMaterialToWallBoardRequest, g.default),
    this._catalogItemClickHandler = void 0,
    this._3dUtil = h.HSApp.View.T3d.Util,
    this.CustomizedModelUtil = h.HSApp.PaintPluginHelper.Util.CustomizedModelUtil
}
