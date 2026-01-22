/**
 * Module: B3Context
 * Original ID: 160188
 * Exports: B3Context
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B3Context = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = a(687077),
c = a(308594),
s = a(242448);

function u(e) {

    return e.instance.getParameterValue(s.ParameterNames.layerId)
}

function d(e) {

    return e.instance.getParameterValue(s.ParameterNames.roomId)
}
t.B3Context = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this.bomData = t, this.dbApi = void 0, this.layers = void 0, this.walls = void 0, this.slabs = void 0, this.slabHoles = void 0, this.layerRooms = void 0, this.roomFaces = void 0, this.layerWalls = void 0, this.layerOpenings = void 0, this.layerContents = void 0, this.layerCustomizedPMModels = void 0, this.roomContents = void 0, this.roomMoldings = void 0, this.roomCustomizations = void 0, this.roomCustomizedModels = void 0, this.moldings = void 0, this.paves = void 0, this.designEntity = void 0, this.concealWork = void 0, this.init()
    }), [{

        key: "init",
        value: function() {

            this.dbApi = new l.BomDateBase(this.bomData), this.getFloorPlanBusinessEntities(), this.getPaveBusinessEntities(), this.getDesignInfo(), this.getConcealedWork()
        }
}, {

key: "getDesignInfo",
value: function() {

    this.designEntity = this.dbApi.find(this.bomData.getBusinessEntities({

        type: "Design"
    }), new c.TypePredicate("Design"))
}
}, {

key: "getConcealedWork",
value: function() {

    var e = this.dbApi.findAll(this.bomData.getBusinessEntities({

        type: "concealedWork"
    }), new c.ConcealedWorkPredicate);
this.concealWork = (0, l.groupByStringKey)(e, u)
}
}, {

key: "getFloorPlanBusinessEntities",
value: function() {

    var e = this.bomData.getBusinessEntities({

        type: "FloorPlan"
    });
this.layers = this.dbApi.findAll(e, new c.LayerPredicate);
var t = this.dbApi.findAll(e, new c.RoomPredicate),
a = this.dbApi.findAll(e, new c.FacePredicate);
this.walls = this.dbApi.findAll(e, new c.WallPredicate), this.slabs = this.dbApi.findAll(e, new c.SlabPredicate), this.layerRooms = (0, l.groupByStringKey)(t, u), this.roomFaces = (0, l.groupByStringKey)(a, d), this.layerWalls = (0, l.groupByStringKey)(this.walls, u);
var n = this.dbApi.findAll(e, (new c.OpeningPredicate).or((new c.ParametricWindowPredicate).or(new c.ParametricOpeningPredicate)));
this.slabHoles = n.filter((function(e) {

    return "slabHole"   == =  e.instance.getParameterValue("type")
}));
var o = n.filter((function(e) {

    return "slabHole"  ! ==   e.instance.getParameterValue("type")
}));
this.layerOpenings = (0, l.groupByStringKey)(o, u);
var i = this.dbApi.findAll(e, new c.ContentPredicate);
this.layerContents = (0, l.groupByStringKey)(i, u), this.roomContents = (0, l.groupByStringKey)(i, d);
var s = this.bomData.getBusinessEntities({

    type: "CustomizedPMModel"
});
this.layerCustomizedPMModels = (0, l.groupByStringKey)(s, u);
var p = this.bomData.getBusinessEntities({

    type: "CustomizationModel"
});
this.roomCustomizedModels = (0, l.groupByStringKey)(p, d);
var f = this.dbApi.findAll(e, new c.NormalMoldingPredicate);
f.push.apply(f, (0, r.default)(this.dbApi.findAll(p, (new c.CustomizedMoldingPredicate).or(new c.NormalMoldingPredicate).or(new c.NCustomizedMoldingPredicate), {

    recursion: !0,
    hitStopRecursion: !0
}))), this.moldings = f, this.roomMoldings = (0, l.groupByStringKey)(f, d);
var m = this.bomData.getBusinessEntities({

    type: "Customization"
});
this.roomCustomizations = (0, l.groupByStringKey)(m, d)
}
}, {

key: "getPaveBusinessEntities",
value: function() {

    var e = this.bomData.getBusinessEntities({

        type: "Pave"
    });
this.paves = this.dbApi.findAll(e, new c.PavePredicate)
}
}])
}()
}
