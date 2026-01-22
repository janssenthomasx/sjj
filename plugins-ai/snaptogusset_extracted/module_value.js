/**
 * Module: module_value
 * Original ID: value
 */

function(e) {

    this.content instanceof p.HSCore.Model.CornerWindow  &&  (this.content.needUpdate = !1);
    var t = this.context.transManager;
    if (this._session = t.startSession(), !this.content.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  ||  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  (this.sketch2dInputControlVisible = this._app.appSettings.getViewItem("sketch2dInputControlVisible"), this.sketch2dInputControlVisible  &&  this._app.appSettings.setViewItem("sketch2dInputControlVisible", !1)), this._saveRestoreData(), this._targetPosition) return this.moveto(this._targetPosition),
    void this._onComplete(this._targetPosition);
    var n = this._app.getActive3DView();
    n  &&  n.setTrackingEntity(this.content),
    n  &&  n.setDragMoveEntityCenterPos(this._getEntityCenterPos());
    var a = Object.assign(this._option  ||  {
    }, e  ||  {
});
this.constraintInRoom = !!a  &&  !!a.constraintInRoom,
this.ignoreSnapOffset = a ? a.ignoreSnapOffset : this.ignoreSnapOffset,
this.keepZAxis = !a  ||  !1  ! ==   a.keepZAxis;
var o = !a  ||  !1  ! ==   a.select;
this.autoFitDirectionEnable = a  &&  void 0  ! ==   a.autoFitDirectionEnable ? !!a.autoFitDirectionEnable : u.HSApp.Util.Content.isContentAutoFitEnable(this.content);
var i = this.content.z,
r = this.content.getUniqueParent();
if (i  +=  this._app.floorplan.scene.getLayerAltitude(r), this.basePoint = {

    x: this.content.x,
    y: this.content.y,
    z: i
}, this.beginPoint = {

x: this.content.x,
y: this.content.y,
z: i
}, this.content.isSimulated) {

var l = t.createRequest(HSFPConstants.RequestType.RestoreSoftCloth, [this.content]);
t.commit(l)
}
this.snappingHelper = new u.HSApp.Snapping.Helper(this.content);
var s = this._getSnappingStrategies(this.snappingHelper);
if (this.snappingHelper.strategies = s, o) {

    var c = u.HSApp.Selection.Manager;
    u.HSApp.Util.Selection.hasOnlySelected(this.content)  ||  (c.unselectAll(), c.select(this.content))
}
this._onBeginMoveCeilingContent(),
this._createGizmo(),
this._getReplaceContents(this.content)
}
