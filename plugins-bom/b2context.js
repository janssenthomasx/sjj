/**
 * Module: B2Context
 * Original ID: 421706
 * Exports: B2Context
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Context = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(687077),
l = a(242448),
c = a(635589),
s = a(308594),
u = a(335778),
d = a(569624);

function p(e) {

    return e.instance.getParameterValue(l.ParameterNames.layerId)
}

function f(e) {

    return e.instance.getParameterValue(l.ParameterNames.roomId)
}
t.B2Context = function() {

    return (0, o.default)((function e(t, a) {

        (0, r.default)(this, e), this.bomData = t, this.metaMap = a, this.dbApi = void 0, this.layers = void 0, this.paves = void 0, this.rooms = void 0, this.layerRooms = void 0, this.roomFaces = void 0, this.contents = void 0, this.openings = void 0, this.customizedEntities = void 0, this.customizationPMEntities = void 0, this.moldings = void 0, this.designEntity = void 0, this.init()
    }), [{

        key: "init",
        value: function() {

            this.dbApi = new i.BomDateBase(this.bomData), this.getPaveBusinessEntities(), this.getFloorPlanBusinessEntities(), this.getDesignInfo()
        }
}, {

key: "getDesignInfo",
value: function() {

    this.designEntity = this.dbApi.find(this.bomData.getBusinessEntities({

        type: "Design"
    }), new s.TypePredicate("Design"))
}
}, {

key: "getFloorPlanBusinessEntities",
value: function() {

    var e = this.bomData.getBusinessEntities({

        type: "FloorPlan"
    });
this.rooms = this.dbApi.findAll(e, new s.RoomPredicate), this.layers = this.dbApi.findAll(e, new s.LayerPredicate);
var t = this.dbApi.findAll(e, new s.RoomPredicate),
a = this.dbApi.findAll(e, new s.FacePredicate);
this.contents = this.dbApi.findAll(e, (new s.ContentPredicate).and(new u.ExpressionPredicate((function(e) {

    return (0, d.contentTypeIsTypeOf)(e.type.contentType, c.HSCatalog.ContentTypeEnum.ext_CustomizedFurniture)
})).not())), this.openings = this.dbApi.findAll(e, (new s.OpeningPredicate).or((new s.ParametricWindowPredicate).or(new s.ParametricOpeningPredicate))), this.moldings = this.dbApi.findAll(e, new s.NormalMoldingPredicate), this.layerRooms = (0, i.groupByStringKey)(t, p), this.roomFaces = (0, i.groupByStringKey)(a, f);
var n = this.bomData.getBusinessEntities({

    type: "CustomizationModel"
});
this.customizedEntities = n, this.customizationPMEntities = this.bomData.getBusinessEntities({

    type: "Customization"
})
}
}, {

key: "getPaveBusinessEntities",
value: function() {

    var e = this.bomData.getBusinessEntities({

        type: "Pave"
    });
this.paves = this.dbApi.findAll(e, new s.PavePredicate)
}
}])
}()
}
