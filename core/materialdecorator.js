/**
 * Module: MaterialDecorator
 * Original ID: 43600
 * Exports: MaterialDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialDecorator = void 0;
const i = o(20198);
t.MaterialDecorator = class {

    constructor(e) {

        this._material = e
    }
getMaterials() {

    if (this._material.mixpaint) {

        const {

            mixPave: e
        } = this._material.mixpaint;
    return i.ServiceManager.getMixPaveService().getMaterials(e)
}
const e = [],
{

    textureURI: t,
    seekId: o
} = this._material;
return o  &&  t  &&  e.push(this._material),
{

    materials: e
}
}
}
}
