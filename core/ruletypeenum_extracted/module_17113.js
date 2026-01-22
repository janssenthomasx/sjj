/**
 * Module: module_17113
 * Original ID: 17113
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(49327),
n = o(92141),
r = o(96366),
a = o(34991);
var s = HSCore.Logger;
class l {

    constructor() {

        this._roomInfo = void 0,
        this._parameter = void 0
    }
init(e, t) {

    this._roomInfo = e,
    this._parameter = Object.assign({

        temperature: 4e3
    }, t)
}
layout(e, t, o) {

    if (!this._roomInfo) return null;
    let a = [];
    const l = new i.default(void 0, r.RuleTypeEnum.HeadLightRule).visit(void 0, this._roomInfo, this._parameter, t);
    l  &&  a.push(...l);
    const c = new n.default(void 0, r.RuleTypeEnum.WindowLightRule).visit(void 0, this._roomInfo, this._parameter, t);
    c  &&  a.push(...c),
    this._roomInfo.getLightContents().forEach((t => {

        const o = t.accept(e, this._roomInfo, this._parameter);
        o  &&  a.push(...o.lights)
    }));
try {

    let e = this._postProcess1(a);
    e  &&  Array.isArray(e)  &&  (a = e),
    e = this._postProcess2(a),
    e  &&  Array.isArray(e)  &&  (a = e),
    this._parameter.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  this._parameter.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (e = this._postProcess3(a), e  &&  Array.isArray(e)  &&  (a = e))
} catch (e) {

s.console.log(`Post process light data failed.\n${
    e instanceof Error ? e.stack : e
}`)
}
return a
}
_postProcess1(e) {

    const t = [],
    o = this._roomInfo.getGeometry();
    return e.forEach((e => {

        const {

            position: i,
            type: n,
            ies: a,
            ruleType: s
        } = e;
    if (i) {

        if (n   == =  HSCore.Model.LightTypeEnum.SpotLight  &&  s  ! ==   r.RuleTypeEnum.DecorativePictureRule) {

            const t = new THREE.Vector2(i.x, i.y),
            n = HSCore.Util.Math.closestDistanceToPolygon(t, o);
            if (n < .29) return;
            n < .49  &&  a   == =  HSConstants.RenderLight.SPOT_LIGHT_NUM_5  &&  (e.ies = HSConstants.RenderLight.SPOT_LIGHT_NUM_7)
        }
    t.push(e)
}
})),
t
}
_postProcess2(e) {

    const t = e => {

        switch (e) {

            case HSConstants.RenderLight.SPOT_LIGHT_NUM_5:
            return 5;
            case HSConstants.RenderLight.SPOT_LIGHT_NUM_7:
            return 7;
            default:
            return 0
        }
},
o = e.filter((e => e.type   == =  HSCore.Model.LightTypeEnum.SpotLight)),
i = e.filter((e => !o.includes(e))),
n = [],
r = [];
if (o.forEach(((e, t, o) => {

    const i = new THREE.Vector2(e.position.x, e.position.y),
    a = o.filter(((e, o) => t  ! ==   o  &&  new THREE.Vector2(e.position.x, e.position.y).sub(i).length() < .4));
    0  ! ==   a.length ? n.push({

        light: e,
        neighbors: a
    }) : r.push(e)
})), 0  ! ==   n.length) {

n.sort(((e, t) => t.neighbors.length - e.neighbors.length)),
n.sort(((e, o) => t(e.light.ies) - t(o.light.ies)));
const e = [];
n.forEach((t => {

    e.includes(t.light)  ||  (i.push(t.light), e.push(...t.neighbors))
})),
i.push(...r)
} else i.push(...o);
return i
}
_postProcess3(e) {

    const t = e.filter((e => e.type   == =  HSCore.Model.LightTypeEnum.SpotLight)),
    o = e.filter((e => e.ruleType  ==  r.RuleTypeEnum.HeadLightRule)),
    i = e.filter((e => !o.includes(e))),
    n = o.filter((e => !t.some((t => {

        const o = new THREE.Vector2(t.position.x, t.position.y);
        return new THREE.Vector2(e.position.x, e.position.y).sub(o).length() < .5
    }))));
return i.push(...n),
i
}
}
class c extends l {

}
class d extends l {

}
class h extends l {

}
class u extends l {

}
class g extends l {

}
class p extends l {

}
class f extends l {

    layout(e, t, o) {

        if (o  &&  (0, a.isTemplateV3)(o.templateKey)) return super.layout(e, t, o);
        if (!this._roomInfo) return null;
        const n = [],
        s = new i.default(void 0, r.RuleTypeEnum.HeadLightRule).visit(void 0, this._roomInfo, this._parameter, void 0);
        return s  &&  n.push(...s),
        n
    }
}
t.default = class {

    static createLayoutByType(e) {

        switch (e) {

            case HSCore.Model.RoomTypeEnum.Bedroom:
            case HSCore.Model.RoomTypeEnum.MasterBedroom:
            case HSCore.Model.RoomTypeEnum.SecondBedroom:
            case HSCore.Model.RoomTypeEnum.KidsRoom:
            case HSCore.Model.RoomTypeEnum.ElderlyRoom:
            case HSCore.Model.RoomTypeEnum.NannyRoom:
            return new d;
            case HSCore.Model.RoomTypeEnum.LivingRoom:
            return new h;
            case HSCore.Model.RoomTypeEnum.DiningRoom:
            return new u;
            case HSCore.Model.RoomTypeEnum.LivingDiningRoom:
            return new g;
            case HSCore.Model.RoomTypeEnum.Kitchen:
            return new f;
            case HSCore.Model.RoomTypeEnum.Bathroom:
            case HSCore.Model.RoomTypeEnum.MasterBathroom:
            case HSCore.Model.RoomTypeEnum.SecondBathroom:
            return new p;
            default:
            return new c
        }
}
}
}
