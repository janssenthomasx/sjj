/**
 * Module: module_970415
 * Original ID: 970415
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t)).dataContent = e.dataContent,
        n.selectedContent = e.selectedContent  ||  {
        },
    n.childContents = Object.values(n.selectedContent.contents  ||  {
    }),
n.contentsJSON = e.contentsJSON,
n.floorplan = e.floorplan,
n.productsMap = e.productsMap  ||  new Map,
n.position = e.position,
n.altKey = e.altKey  ||  !1,
n.pasteContent = null,
n.entity = e.entity,
n.rotation = e.rotation,
n
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "generateContext",
        value: function() {

            var e = this.contentsJSON;
            if (!e) return null;
            var t = d.HSCore.Util.Entity,
            n = new Map,
            a = new Map,
            o = new Map,
            i = new Map,
            r = new Map,
            l = {
            },
        s = new Map,
        c = this.productsMap,
        u = {

            data: {
            },
        statesData: l,
        constraintsData: s,
        materialsData: r,
        productsMap: c,
        entities: {
        },
    materials: new Map,
    states: {
    },
constraints: {
},
idGenerator: t.createIDGeneratorForClone(n, d.HSCore.Util.IDGeneratorType.Entity),
materialIdGenerator: t.createIDGeneratorForClone(a, d.HSCore.Util.IDGeneratorType.Material),
stateIdGenerator: t.createIDGeneratorForClone(o, d.HSCore.Util.IDGeneratorType.State),
constraintIdGenerator: t.createIDGeneratorForClone(i, d.HSCore.Util.IDGeneratorType.Constraint)
};
return e.data.forEach((function(e) {

    u.data[e.id] = e
})), e.states.forEach((function(e) {

l[e.id] = e
})), e.states.forEach((function(e) {

var t = d.HSCore.State.State.loadFromDump(e, u);
u.states[e.id] = t
})), e.constraints.forEach((function(e) {

s.set(e.id, e)
})), e.constraints.forEach((function(e) {

var t = d.HSCore.Constraint.Constraint.loadFromDump(e, u);
u.constraints[e.id] = t
})), e.materials  &&  e.materials.forEach((function(e) {

r.set(e.id, e)
})), e.materials  &&  e.materials.forEach((function(e) {

var t = d.HSCore.Material.MaterialData.loadFromDump(e, u);
u.materials.set(e.id, t)
})), e.products.forEach((function(e) {

if (e  &&  (!c.has(e.id)  ||  d.HSCatalog.ProductTypeEnum.PAssembly   == =  e.productType)) {

    var t = d.HSCatalog.Meta.load(e);
    c.set(e.id, t)
}
})), u
}
}, {

key: "onCommit",
value: function() {

    var e = this.generateContext(),
    n = d.HSCore.Model.Entity.loadFromDump(this.dataContent, e);
    return this.position  &&  (n.x = this.position.x, n.y = this.position.y, n.z = this.position.z), this.rotation  &&  (n.rotation = this.rotation), this.addContent(n), this.childContents.forEach((function(e) {

        e.assignTo(n)
    })), n instanceof d.HSCore.Model.PAssembly ? this._contentSpec = d.HSCore.Util.Content.getPAssemblySpec(n) : n instanceof d.HSCore.Model.CornerWindow  &&  n.buildPartsInfo(), g(t, "onCommit", this, 3)([]), this.pasteContent = n, n
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onUndo",
value: function() {

    var e = this;
    this.pasteContent instanceof d.HSCore.Model.PAssembly ? this.contentSpec = d.HSCore.Util.Content.removePAssembly(this.pasteContent) : this.pasteContent.setFlagOn(d.HSCore.Model.EntityFlagEnum.removed), this.altKey  &&  this.childContents.forEach((function(t) {

        t.assignTo(e.selectedContent)
    })), g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    var e = this;
    this.contentSpec  &&  d.HSCore.Util.Content.addPAssembly(this.contentSpec), this.altKey  &&  this.childContents.forEach((function(t) {

        t.assignTo(e.pasteContent)
    })), g(t, "onRedo", this, 3)([])
}
}, {

key: "addContentToActiveLayer",
value: function(e) {

    this.floorplan.scene.activeLayer.hasChild(e)  &&  this.floorplan.scene.activeLayer.removeChild(e.ID), d.HSCore.Util.Content.addContent(this.getContentSpec(e))
}
}, {

key: "addContent",
value: function(e) {

    var t = this;
    e.members  &&  e.members.forEach((function(e) {

        t.addContent(e)
    })), this.addContentToActiveLayer(e)
}
}, {

key: "getContentSpec",
value: function(e) {

    return {

        content: e,
        host: e.getHost(),
        parent: this.floorplan.scene.activeLayer
    }
}
}, {

key: "getDescription",
value: function() {

    return "粘贴物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
