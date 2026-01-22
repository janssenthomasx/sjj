/**
 * Module: DesignInfoContext
 * Original ID: 394359
 * Exports: DesignInfoContext
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DesignInfoContext = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(687077),
l = n(308594),
s = n(335778),
c = n(569624),
d = n(242448);

function u(e) {

    return e.instance.getParameterValue(d.ParameterNames.layerId)
}

function p(e) {

    return e.instance.getParameterValue(d.ParameterNames.roomId)
}
t.DesignInfoContext = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this.bomData = t, this.dbApi = void 0, this.layers = void 0, this.paves = void 0, this.rooms = void 0, this.walls = void 0, this.layerRooms = void 0, this.roomFaces = void 0, this.contents = void 0, this.openings = void 0, this.customizedBackgroundWall = void 0, this.customizedCeiling = void 0, this.customizedPlatform = void 0, this.customizedEntities = void 0, this.customizedPMEntities = void 0, this.customizationEntities = void 0, this.moldings = void 0, this.cornices = void 0, this.baseboards = void 0, this.designEntity = void 0, this.init()
    }), [{

        key: "init",
        value: function() {

            this.dbApi = new r.BomDateBase(this.bomData), this.getPaveBusinessEntities(), this.getFloorPlanBusinessEntities(), this.getDesignInfo()
        }
}, {

key: "getDesignInfo",
value: function() {

    this.designEntity = this.dbApi.find(this.bomData.getBusinessEntities({

        type: "Design"
    }), new l.TypePredicate("Design"))
}
}, {

key: "getFloorPlanBusinessEntities",
value: function() {

    var e = this.bomData.getBusinessEntities({

        type: "FloorPlan"
    });
this.rooms = this.dbApi.findAll(e, new l.RoomPredicate), this.walls = this.dbApi.findAll(e, new l.WallPredicate), this.layers = this.dbApi.findAll(e, new l.LayerPredicate);
var t = this.dbApi.findAll(e, new l.RoomPredicate),
n = this.dbApi.findAll(e, new l.FacePredicate);
this.contents = this.dbApi.findAll(e, (new l.ContentPredicate).and(new s.ExpressionPredicate((function(e) {

    return (0, c.contentTypeIsTypeOf)(e.type.contentType, HSCatalog.ContentTypeEnum.ext_CustomizedFurniture)
})).not())), this.openings = this.dbApi.findAll(e, (new l.OpeningPredicate).or((new l.ParametricWindowPredicate).or(new l.ParametricOpeningPredicate))), this.moldings = this.dbApi.findAll(e, new l.NormalMoldingPredicate), this.baseboards = this.dbApi.findAll(e, new l.BaseboardPredicate), this.cornices = this.dbApi.findAll(e, new l.CornicePredicate), this.layerRooms = (0, r.groupByStringKey)(t, u), this.roomFaces = (0, r.groupByStringKey)(n, p);
var a = this.bomData.getBusinessEntities({

    type: "CustomizationModel"
});
this.customizedEntities = a, this.customizedBackgroundWall = this.dbApi.findAll(a, new l.CustomizedBackgroundWallPredicate), this.customizedCeiling = this.dbApi.findAll(a, new l.CustomizedCeilingPredicate), this.customizedPlatform = this.dbApi.findAll(a, new l.CustomizedPlatformPredicate), this.customizedPMEntities = this.bomData.getBusinessEntities({

    type: "CustomizedPMModel"
}), this.customizationEntities = this.bomData.getBusinessEntities({

type: "Customization"
})
}
}, {

key: "getPaveBusinessEntities",
value: function() {

    var e = this.bomData.getBusinessEntities({

        type: "Pave"
    });
this.paves = this.dbApi.findAll(e, new l.PavePredicate)
}
}])
}()
}
