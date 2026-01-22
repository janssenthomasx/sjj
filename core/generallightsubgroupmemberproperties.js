/**
 * Module: GeneralLightSubGroupMemberProperties
 * Original ID: 55921
 * Exports: LightSubGroupCompareUtil, SpotPhysicalLightSubGroupMemberProperties, PhysicalLightSubGroupMemberProperties, MeshLightSubGroupMemberProperties, VirtualAreaLightSubGroupMemberProperties, FlatLightSubGroupMemberProperties, AttenuatedSpotLightSubGroupMemberProperties, SpotLightSubGroupMemberProperties, PointLightSubGroupMemberProperties, GeneralLightSubGroupMemberProperties
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightSubGroupCompareUtil = t.SpotPhysicalLightSubGroupMemberProperties = t.PhysicalLightSubGroupMemberProperties = t.MeshLightSubGroupMemberProperties = t.VirtualAreaLightSubGroupMemberProperties = t.FlatLightSubGroupMemberProperties = t.AttenuatedSpotLightSubGroupMemberProperties = t.SpotLightSubGroupMemberProperties = t.PointLightSubGroupMemberProperties = t.GeneralLightSubGroupMemberProperties = void 0;
const i = o(41861);
class n {

    constructor() {

        this.z = !1,
        this.close = !1,
        this.affectSpecular = !1,
        this.intensity = !1,
        this.rotation = !1,
        this.temperature = !1,
        this.rgb = !1,
        this.volumeLight = !1
    }
}
t.GeneralLightSubGroupMemberProperties = n,
t.PointLightSubGroupMemberProperties = class extends n {

    constructor() {

        super(...arguments),
        this.radius = !1
    }
},
t.MeshLightSubGroupMemberProperties = class extends n {

},
t.PhysicalLightSubGroupMemberProperties = class extends n {

};
class r extends n {

    constructor() {

        super(...arguments),
        this.XRotation = !1,
        this.YRotation = !1,
        this.ZRotation = !1
    }
}
class a extends r {

    constructor() {

        super(...arguments),
        this.IES = !1
    }
}
t.SpotLightSubGroupMemberProperties = a,
t.SpotPhysicalLightSubGroupMemberProperties = class extends r {

    constructor() {

        super(...arguments),
        this.IES = !1
    }
},
t.AttenuatedSpotLightSubGroupMemberProperties = class extends a {

    constructor() {

        super(...arguments),
        this.nearAttenuationStart = !1,
        this.nearAttenuationEnd = !1,
        this.farAttenuationStart = !1,
        this.farAttenuationEnd = !1,
        this.hotspotAngle = !1,
        this.falloffAngle = !1
    }
};
class s extends r {

    constructor() {

        super(...arguments),
        this.width = !1,
        this.height = !1,
        this.double_flat = !1
    }
}
t.VirtualAreaLightSubGroupMemberProperties = s,
t.FlatLightSubGroupMemberProperties = class extends s {

};
class l {

}
t.LightSubGroupCompareUtil = l,
l.setPropertyByValue = (e, t, o) => {

    t[e] = o
},
l.updateProperty = (e, t) => {

    !e  ||  !t  ||  t.length < 1  ||  Object.keys(e).forEach((o => {

        let n = !0;
        if ("number"  ==  typeof t[0][o]) {

            for (let e = 1; e < t.length; ++e)
            if (isNaN(t[e][o])  ||  isNaN(t[e - 1][o])  ||  Math.abs(t[e][o] - t[e - 1][o]) > 1e-4) {

                n = !1;
                break
            }
    } else
for (let e = 1; e < t.length; ++e) {

    const r = t[e - 1],
    a = t[e];
    if (r[o]  ! ==   a[o]) {

        if ("rgb"  ! ==   o) {

            "object"  ==  typeof a[o]  &&  i.Logger.console.warn("Unsupport member: " + o), n = !1;
            break
        }
    if (!Array.isArray(r[o])  ||  !Array.isArray(a[o])) {

        n = !1;
        break
    }
if (r[o][0]  ! ==   a[o][0]  ||  r[o][1]  ! ==   a[o][1]  ||  r[o][2]  ! ==   a[o][2]) {

    n = !1;
    break
}
}
}
l.setPropertyByValue(o, e, n)
}))
}
}
