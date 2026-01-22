/**
 * Module: LightSetLibrary
 * Original ID: 38222
 * Exports: LightSetLibrary
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightSetLibrary = void 0;
const i = o(62615);
class n {

    static loadDefault() {

        [HSConstants.RenderLight.SPOT_LIGHT_NUM_1,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_2,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_3,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_4,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_5,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_6,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_7,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_8,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_9,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_10,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_11,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_12,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_13,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_14,
            HSConstants.RenderLight.SPOT_LIGHT_NUM_15,
            HSConstants.RenderLight.FILL_LIGHT_NUM_1,
            HSConstants.RenderLight.FILL_LIGHT_NUM_2,
            HSConstants.RenderLight.FILL_LIGHT_NUM_3,
            HSConstants.RenderLight.FILL_LIGHT_NUM_4,
            HSConstants.RenderLight.FILL_LIGHT_NUM_5,
            HSConstants.RenderLight.FILL_LIGHT_NUM_6,
            HSConstants.RenderLight.FILL_LIGHT_NUM_7].forEach((e => {

            n.add({

                key: e,
                label: e
            })
    })),
Object.values(i.LightTypeEnum).forEach((e => {

    n.add({

        key: e,
        label: e
    })
}))
}
static getLightSetData() {

    return this._lightData
}
static get(e) {

    return n._lightData.get(e)
}
static add(e) {

    n._lightData.set(e.key, e)
}
static delete(e) {

    n._lightData.delete(e)
}
}
t.LightSetLibrary = n,
n._lightData = new Map
}
