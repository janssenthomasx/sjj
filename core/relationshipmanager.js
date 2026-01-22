/**
 * Module: RelationshipManager
 * Original ID: 26564
 * Exports: RelationshipManager
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RelationshipManager = void 0;
const i = o(34192),
n = o(30239),
r = o(35141),
a = o(69749);
t.RelationshipManager = class {

    constructor(e) {

        this.doc = e,
        this._context = new i.Context(this),
        this._sweepPathRelation = new n.SweepPathRelation(this),
        this._faceVisibleRelation = new r.FaceVisibleRelation(this),
        this._contentInRoomRelation = new a.ContentInRoomRelation(this),
        this._sceneObj = this._context.createRelationshipModel(this.doc.scene, void 0)
    }
openDocument() {

    this._sceneObj  &&  this._sceneObj.clear(),
    this._sceneObj = this._context.createRelationshipModel(this.doc.scene, void 0)
}
clear() {

    this._sceneObj  &&  (this._sceneObj.clear(), this._sceneObj = null, this._sweepPathRelation.clearAll(), this._faceVisibleRelation.clearAll(), this._contentInRoomRelation.clearAll())
}
registerConfigs(e, t) {

    this._context.configRegister.register(e, t)
}
unregisterConfigs(e) {

    this._context.configRegister.unregister(e)
}
getRootNode() {

    return this._sceneObj
}
getSweepPathRelation() {

    return this._sweepPathRelation
}
getFaceVisibleRelation() {

    return this._faceVisibleRelation
}
getContentInRoomRelation() {

    return this._contentInRoomRelation
}
}
}
