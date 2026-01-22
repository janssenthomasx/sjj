/**
 * Module: ParametricModelFgiParseUtil
 * Original ID: 92674
 * Exports: ParametricModelFgiParseUtil
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricModelFgiParseUtil = void 0,
t.ParametricModelFgiParseUtil = class {

    static getFgiParserMeshKey(e, t, o) {

        let i = e;
        const n = HSCore.Doc.getDocManager().activeDocument.getEntityById(t);
        if (n) {

            const e = new HSCore.Model.ParametricModelDecorator(n).getTopLevelModel();
            if (e  &&  (e instanceof HSCore.Model.NCustomizedParametricBackgroundWall  ||  e instanceof HSCore.Model.NCPBackgroundWallUnit  ||  e instanceof HSCore.Model.ParametricCurtain  ||  e instanceof HSCore.Model.ParametricBathroomCabinet)) {

                const t = HSCore.Util.NCustomizedFeatureModel.getVariableNameByMeshName(e, o);
                t  &&  (i = i + "-" + t)
            }
    }
return i
}
}
}
