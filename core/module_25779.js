/**
 * Module: module_25779
 * Original ID: 25779
 */

(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_754293__) => {

    "use strict";
    __nested_webpack_require_754293__.r(__nested_webpack_exports__),
    __nested_webpack_require_754293__.d(__nested_webpack_exports__, {

        ObjectPool: () => ObjectPool
    });
var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_754293__(4155),
core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_0___default = __nested_webpack_require_754293__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_0__),
core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_754293__(60537),
core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_1___default = __nested_webpack_require_754293__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_1__),
core_js_modules_es_array_reduce_js__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_754293__(33307),
core_js_modules_es_array_reduce_js__WEBPACK_IMPORTED_MODULE_2___default = __nested_webpack_require_754293__.n(core_js_modules_es_array_reduce_js__WEBPACK_IMPORTED_MODULE_2__),
core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_754293__(61227),
core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_3___default = __nested_webpack_require_754293__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_3__),
core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_754293__(86352),
core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_4___default = __nested_webpack_require_754293__.n(core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_4__),
core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_5__ = __nested_webpack_require_754293__(4968),
core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_5___default = __nested_webpack_require_754293__.n(core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_5__),
core_js_modules_esnext_iterator_reduce_js__WEBPACK_IMPORTED_MODULE_6__ = __nested_webpack_require_754293__(10993),
core_js_modules_esnext_iterator_reduce_js__WEBPACK_IMPORTED_MODULE_6___default = __nested_webpack_require_754293__.n(core_js_modules_esnext_iterator_reduce_js__WEBPACK_IMPORTED_MODULE_6__),
core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_7__ = __nested_webpack_require_754293__(38776),
core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_7___default = __nested_webpack_require_754293__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_7__),
_log_logger__WEBPACK_IMPORTED_MODULE_8__ = __nested_webpack_require_754293__(41861);
class ObjectPool {

    constructor() {

        this._poolByType = new Map,
        this._customCreatorByType = new Map
    }
static getInstance() {

    return ObjectPool.ins  ||  (ObjectPool.ins = new ObjectPool),
    ObjectPool.ins
}
get(type) {

    let obj = this._findAvailableObjectFromPool(type);
    if (obj) obj.xReset();
    else {

        const creator = this._customCreatorByType.get(type);
        obj = creator ? creator() : new (eval(type)),
        HSCore.Util.Object.makeDisposable(obj),
        HSCore.Util.Object.makeRefCounted(obj),
        this._addObjectToPool(type, obj)
    }
return obj.xAddRef()
}
registerCreator(e, t) {

    this._customCreatorByType.set(e, t)
}
_findAvailableObjectFromPool(e) {

    const t = this._poolByType.get(e);
    return t ? t.find((function (e) {

        return e.xIsDisposed
    })) : t
}
_addObjectToPool(e, t) {

    let o = this._poolByType.get(e);
    o  ||  (o = [], this._poolByType.set(e, o)),
    o.push(t)
}
logPoolStatus() {

    _log_logger__WEBPACK_IMPORTED_MODULE_8__.Logger.console.log("HSCore.Util.ObjectPool Status:"),
    this._poolByType.forEach((function (e, t) {

        const o = e.reduce((function (e, t) {

            return t.xIsDisposed  ||  e++, e
        }), 0);
    _log_logger__WEBPACK_IMPORTED_MODULE_8__.Logger.console.log("- " + t + ": " + o + "/" + e.length), e.forEach((function (e) {

        e.xIsDisposed  ||  (_log_logger__WEBPACK_IMPORTED_MODULE_8__.Logger.console.log(e), _log_logger__WEBPACK_IMPORTED_MODULE_8__.Logger.console.log("> " + e.xDebugInfo))
    }))
}))
}
}
ObjectPool.ins = void 0
}
