/**
 * Module: module_3901
 * Original ID: 3901
 */

(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_71519__) => {

    "use strict";
    __nested_webpack_require_71519__.d(__nested_webpack_exports__, {

        X: () => Params,
        b: () => ModeTypeEnum
    });
var _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_71519__(9859),
_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0___default = __nested_webpack_require_71519__.n(_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__),
lodash__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_71519__(6773),
lodash__WEBPACK_IMPORTED_MODULE_1___default = __nested_webpack_require_71519__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
const ModeTypeEnum = {

    normal: "normal",
    iframe: "iframe",
    readonly: "readonly"
};
Object.freeze(ModeTypeEnum);
const toBoolean = (value, defaultValue) => {

    try {

        const ret = eval(value.toLowerCase());
        if ("boolean"  ==  typeof ret) return ret
    } catch (e) {
}
return defaultValue  ||  !1
};
class Params {

    constructor() {

        this.reset()
    }
reset() {

    this.mode = ModeTypeEnum.normal,
    this.locale = "zh_CN",
    this.assetId = void 0,
    this.tenant = "ezhome",
    this.ismodeller = !1,
    this.svgCanvas = !0,
    this.webglCanvas = !0,
    this.debug = !1,
    this.level = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__.HSCore.LogLevelEnum.info,
    this.sessionkey = void 0,
    this.usenativesignin = !1,
    this.defaultRegion = {

        code: "global",
        displayName: "Chinese",
        defaultLang: "zh_CN",
        langs: [{

                code: "en_US",
                displayName: "English"
            },
        {

            code: "zh_CN",
            displayName: "中文"
        },
    {

        code: "fr_FR",
        displayName: "Français"
    }]
},
this.allRegions = [this.defaultRegion],
this.region = Object.assign({
}, this.defaultRegion),
this.ngm = !1,
this.ngmui = !1,
this.frametask = !0,
this.diymaterial = !1,
this.paintworker = !0,
this.polygontool = !0,
this.multiLayer = !0,
this.parseFgiInWorker = !1,
this.nativeuv = !0,
this.env = "default",
this.biz = "",
this.langSwitch = !1,
this.isPreProdEnv = !1,
this.newPropertyBar = !0,
this.hardupgrade = !1,
this.mtlSubEnv = "default_sub_env"
}
set(e) {

    this._queryStrings = lodash__WEBPACK_IMPORTED_MODULE_1___default().cloneDeep(e);
    for (let t in e) {

        const i = e[t].trim();
        if (e.hasOwnProperty(t)  &&  ""  ! ==   i) switch (t) {

            case "ngm":
            break;
            case "ngmui":
            this.ngmui = toBoolean(i, !1);
            break;
            case "mode":
            ModeTypeEnum.hasOwnProperty(i)  &&  (this.mode = ModeTypeEnum[i]);
            break;
            case "level":
            this.level = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__.HSCore.Logger.setLevel(i);
            break;
            case "brand":
            this.tenant = i.toLowerCase();
            break;
            case "lang":
            case "locale":
            this.locale = i;
            break;
            case "svg":
            this.svgCanvas = toBoolean(i, this.svgCanvas);
            break;
            case "webgl3d":
            this.webglCanvas = toBoolean(i, this.webglCanvas);
            break;
            case "aux3d":
            this.aux3d = toBoolean(i, this.aux3d);
            break;
            case "aux2d":
            this.aux2d = toBoolean(i, this.aux2d);
            break;
            case "fcdbg":
            this.debug = toBoolean(i, this.debug);
            break;
            case "frametask":
            this.frametask = toBoolean(i, !0);
            break;
            case "diymaterial":
            this.diymaterial = toBoolean(i, !1);
            break;
            case "paintworker":
            this.paintworker = toBoolean(i, !1);
            break;
            case "polygontool":
            this.polygontool = toBoolean(i, !1);
            break;
            case "parseFgiInWorker":
            this.parseFgiInWorker = toBoolean(i, !1);
            break;
            case "multiLayer":
            this.multiLayer = toBoolean(i, !0);
            break;
            case "seekid":
            case "assetId":
            case "sessionkey":
            case "coupontype":
            this[t] = i;
            break;
            case "hs_design_id":
            this.assetId = i;
            break;
            case "modeller":
            this.ismodeller = toBoolean(i, this.ismodeller);
            break;
            case "usenativesignin":
            this.usenativesignin = toBoolean(i, this.usenativesignin);
            break;
            case "env":
            this.env = i.toLowerCase();
            break;
            case "biz":
            this.biz = i.toLowerCase();
            break;
            case "langSwitch":
            this.langSwitch = toBoolean(i, !1);
            break;
            case "newPropertyBar":
            this.newPropertyBar = toBoolean(i, !0);
            break;
            case "hardupgrade":
            this.hardupgrade = toBoolean(i, !1);
            break;
            default:
            this["_" + t] = i
        }
}
this.setRegion({

    region: e.region,
    locale: this.locale
})
}
getParam(e) {

    if (this.hasOwnProperty(e)) return this[e];
    let t = this["_" + e];
    const i = HSApp.Config.URL_PARAM_SCHEMA;
    let n,
    s;
    return i  &&  ("coupon"  ! ==   e  ||  t  ||  "ihome"  ! ==   this.env  ||  (t = "ysjj"), n = i.find((i => i.key   == =  e  &&  i.alias   == =  t))),
    e  &&  this["_" + e]  &&  t  &&  (s = {

        key: this["_" + e],
        value: t
    }),
n  ||  s
}
setRegion(e, t) {

    t  &&  t.items  &&  (this.allRegions = t.items, this.defaultRegion = this.allRegions.find((function(e) {

        return e.code.toLowerCase()   == =  t.defaultRegioncode.toLowerCase()
    }))),
this.region = this.allRegions.find((t => t.code.toLowerCase()   == =  (e.region  ||  this.defaultRegion.code).toLowerCase()))  ||  this.defaultRegion;
const i = this.region.langs.find((t => t.code.toLowerCase()   == =  (e.locale  ||  this.locale).toLowerCase()));
this.locale = i ? i.code : this.region.defaultLang
}
setLocale(e) {

    const t = this.region.langs.find((t => t.code.toLowerCase()   == =  (e  ||  this.region.defaultLang).toLowerCase()));
    this.locale = t ? t.code : this.region.defaultLang
}
setQS(e) {

    this._queryStrings = lodash__WEBPACK_IMPORTED_MODULE_1___default().cloneDeep(e)
}
}
}
