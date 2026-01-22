/**
 * Module: module_60032
 * Original ID: 60032
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = this.getDefaultHeight(t),
        {

            intensity: a,
            temperature: s,
            ies: l
        } = super.getDefaultLight(e, t, o),
    c = this._adjustPosition(n, t, -.75)  ||  n;
    return [{

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: s,
            intensity: a,
            position: c,
            height: r,
            ies: l
        }]
}
}
t.default = n
}
