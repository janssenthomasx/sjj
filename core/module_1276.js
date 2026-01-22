/**
 * Module: module_1276
 * Original ID: 1276
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PAssemblyProcessor: () => i
    }),
o(60537);
const i = {

    _prevprocessors: [],
    addPrevProcessor: function (e) {

        this._prevprocessors.push(e)
    },
removePrevProcessor: function (e) {

    return this._prevprocessors.splice(this._prevprocessors.indexOf(e), 1)
},
getPrevProcessors: function () {

    return i._prevprocessors
},
_metabuilders: [],
addMetaBuilder: function (e) {

    this._metabuilders.push(e)
},
removeMetaBuilder: function (e) {

    return this._metabuilders.splice(this._metabuilders.indexOf(e), 1)
},
getMetaBuilders: function () {

    return i._metabuilders
},
_postprocessors: [],
addPostProcessor: function (e) {

    this._postprocessors.push(e)
},
removePostProcessor: function (e) {

    return this._postprocessors.splice(this._postprocessors.indexOf(e), 1)
},
getPostProcessors: function () {

    return i._postprocessors
},
_prevprocessorsForNewDataModel: [],
addPrevProcessorForNewDataModel: function (e) {

    i._prevprocessorsForNewDataModel.push(e)
},
removePrevProcessorForNewDataModel: function (e) {

    i._prevprocessorsForNewDataModel.splice(i._prevprocessorsForNewDataModel.indexOf(e), 1)
},
getPrevProcessorsForNewDataModel: function () {

    return i._prevprocessorsForNewDataModel
},
_postprocessorsForNewDataModel: [],
addPostProcessorForNewDataModel: function (e) {

    i._postprocessorsForNewDataModel.push(e)
},
removePostProcessorForNewDataModel: function (e) {

    i._postprocessorsForNewDataModel.splice(i._postprocessorsForNewDataModel.indexOf(e), 1)
},
getPostProcessorsForNewDataModel: function () {

    return i._postprocessorsForNewDataModel
}
}
}
