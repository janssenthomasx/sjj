/**
 * Module: module_86753
 * Original ID: 86753
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(34991);
class r extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        if ((0, n.isTemplateV3)(o.templateKey)) {

            const i = (0, n.getLightInfo)(e.getContents()[0].metadata.extension);
            let r = i ? i.temperature : o.temperature;
            o.templateKey  ==  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  (r = 5500);
            const a = [],
            s = e.getPosition(),
            l = e.getRotation(),
            c = s.z - .1;
            if (c < t.getCeilingHeight() / 2) return [];
            const d = {

                width: e.getSize().x / 2,
                length: e.getSize().y / 2
            },
        h = 4500,
        u = {

            type: HSCore.Model.LightTypeEnum.FlatLight,
            temperature: r,
            intensity: h,
            position: s,
            height: c,
            size: d,
            ies: void 0,
            XRotation: 0,
            YRotation: 0,
            ZRotation: l
        };
    return a.push(u),
    a
}
return []
}
_isValid(e, t, o) {

    return !0
}
}
t.default = r
}
