/**
 * Module: EntityProxy
 * Original ID: 48584
 * Exports: EntityProxyFactory, EntityProxyObject, EntityProxyTypeEnum
 */

(e, t) => {

    "use strict";
    var o;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EntityProxyFactory = t.EntityProxyObject = t.EntityProxyTypeEnum = void 0,
(o = t.EntityProxyTypeEnum  ||  (t.EntityProxyTypeEnum = {
})).CustomizationProduct = "Customization-Product-Proxy-ID",
o.CustomizedPMInstance = "CustomizedPMInstanceModel-Proxy-ID",
t.EntityProxyObject = class {

    getEntitySizeLimitation(e) {

        return {
        }
}
};
class i {

    static registeProxyObject(e, t, o) {

        this._proxyObjectById.set(e, [t, o])
    }
static getProxyObject(e) {

    const t = this._proxyObjectById.get(e);
    if (t) return t[0]
}
}
t.EntityProxyFactory = i,
i._proxyObjectById = new Map
}
