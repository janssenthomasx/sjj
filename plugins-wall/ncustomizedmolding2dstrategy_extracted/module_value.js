/**
 * Module: module_value
 * Original ID: value
 */

function(e, n, i) {

    var a = this;
    C(t, "init", this, 3)([e, n, i]),
    this._updateViewCursor();
    var o = [];
    if (this.app.floorplan.forEachContent((function(e) {

        (e instanceof d.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof d.HSCore.Model.NCustomizedModelLightSlot)  &&  !e.isFlagOn(d.HSCore.Model.EntityFlagEnum.freezed)  &&  o.push(e)
    })), 0  ! ==   o.length) {

    var r = this.app.getActive3DView();
    o.forEach((function(e) {

        var t = r.displayList[e.id];
        t  &&  a._customizedEntities.push(t)
    }));
var l = r.selector.picker;
l  &&  (l.sortTolerance = .012)
}
n   == =  d.HSCore.Model.MoldingTypeEnum.Mitre  &&  (this._isLineSelecting = !0, this._updateViewCursor()),
this._startPreviewMolding(),
this._setBackgroundNormal(),
this.app.transManager.signalUndoRedoStateChanged.listen(this._updateGraphicsDatasMap),
this.isStrategyInit = !0
}
