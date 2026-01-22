/**
 * Module: module_81884
 * Original ID: 81884
 */

(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_2858632__) => {

    "use strict";
    __nested_webpack_require_2858632__.r(__nested_webpack_exports__),
    __nested_webpack_require_2858632__.d(__nested_webpack_exports__, {

        JSONDecycle: () => JSONDecycle,
        JSONRetrocycle: () => JSONRetrocycle
    });
var core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_2858632__(4155),
core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_0___default = __nested_webpack_require_2858632__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_0__),
core_js_modules_es_json_stringify_js__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_2858632__(35633),
core_js_modules_es_json_stringify_js__WEBPACK_IMPORTED_MODULE_1___default = __nested_webpack_require_2858632__.n(core_js_modules_es_json_stringify_js__WEBPACK_IMPORTED_MODULE_1__),
core_js_modules_es_regexp_constructor_js__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_2858632__(85383),
core_js_modules_es_regexp_constructor_js__WEBPACK_IMPORTED_MODULE_2___default = __nested_webpack_require_2858632__.n(core_js_modules_es_regexp_constructor_js__WEBPACK_IMPORTED_MODULE_2__),
core_js_modules_es_regexp_dot_all_js__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_2858632__(9418),
core_js_modules_es_regexp_dot_all_js__WEBPACK_IMPORTED_MODULE_3___default = __nested_webpack_require_2858632__.n(core_js_modules_es_regexp_dot_all_js__WEBPACK_IMPORTED_MODULE_3__),
core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_2858632__(58206),
core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_4___default = __nested_webpack_require_2858632__.n(core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_4__),
core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_5__ = __nested_webpack_require_2858632__(23895),
core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_5___default = __nested_webpack_require_2858632__.n(core_js_modules_es_regexp_test_js__WEBPACK_IMPORTED_MODULE_5__),
core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_6__ = __nested_webpack_require_2858632__(44122),
core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_6___default = __nested_webpack_require_2858632__.n(core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_6__),
core_js_modules_es_weak_map_js__WEBPACK_IMPORTED_MODULE_7__ = __nested_webpack_require_2858632__(20147),
core_js_modules_es_weak_map_js__WEBPACK_IMPORTED_MODULE_7___default = __nested_webpack_require_2858632__.n(core_js_modules_es_weak_map_js__WEBPACK_IMPORTED_MODULE_7__),
core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_8__ = __nested_webpack_require_2858632__(61227),
core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_8___default = __nested_webpack_require_2858632__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_8__),
core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_9__ = __nested_webpack_require_2858632__(4968),
core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_9___default = __nested_webpack_require_2858632__.n(core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_9__),
core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_10__ = __nested_webpack_require_2858632__(38776),
core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_10___default = __nested_webpack_require_2858632__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_10__);

function JSONDecycle(e, t) {

    const o = new WeakMap;
    return function e(i, n) {

        let r,
        a;
        return void 0  ! ==   t  &&  (i = t(i)),
        "object"  !=  typeof i  ||  null   == =  i  ||  i instanceof Boolean  ||  i instanceof Date  ||  i instanceof Number  ||  i instanceof RegExp  ||  i instanceof String ? i : (r = o.get(i), void 0  ! ==   r ? {

            $ref: r
        } : (o.set(i, n), Array.isArray(i) ? (a = [], i.forEach((function (t, o) {

        a[o] = e(t, n + "[" + o + "]")
    }))) : (a = {
}, Object.keys(i).forEach((function (t) {

let o;
try {

    o = i[t]
} catch (e) {

return void log.error("JSONDecycle: exception thrown on property '".concat(t, "': ").concat(e), "HSCore.JSONDecycle")
}
a[t] = e(o, n + "[" + JSON.stringify(t) + "]")
}))), a))
}(e, "$")
}

function JSONRetrocycle($) {

    const px = /^\$(?:\[(?:\d+|"(?:[^\\"\u0000-\u001f]|\\(?:[\\"\/bfnrt]|u[0-9a-zA-Z]{
            4
        }))*")\])*$/;
return function rez(value) {

    value  &&  "object"  ==  typeof value  &&  (Array.isArray(value) ? value.forEach((function (element, i) {

        if ("object"  ==  typeof element  &&  null  ! ==   element) {

            const path = element.$ref;
            "string"  ==  typeof path  &&  px.test(path) ? value[i] = eval(path) : rez(element)
        }
})) : Object.keys(value).forEach((function (name) {

const item = value[name];
if ("object"  ==  typeof item  &&  null  ! ==   item) {

    const path = item.$ref;
    "string"  ==  typeof path  &&  px.test(path) ? value[name] = eval(path) : rez(item)
}
})))
}($),
$
}
}
