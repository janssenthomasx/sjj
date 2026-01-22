/**
 * Module: module_944245
 * Original ID: 944245
 */

e => {

    e.exports = {

        logger: log.logger("plugin.editdesign"),
        tempDesign: {
        },
    projectData: [],
    styleData: {
    },
pcdData: {
},
getDesignMeta: function() {

    return HSApp.App.getApp().designMetadata
},
isDirectSaveAgain: function(e) {

    return e   == =  this.getDesignMeta().get("designId")
},
isOwner: function(e) {

    var t = this.getDesignMeta();
    return adskUser.isLogin()  &&  t.get("userId")   == =  e
},
isReadOnly: function() {

    return HSApp.Util.Design.isReadOnly()
},
isPrivate: function() {

    return this.getDesignMeta().get("documentStatus")   == =  HSCore.Doc.DocumentStatus.Private
},
isTemplateDesignUser: function() {

    return adskUser.adaId   == =  HSApp.Config.ADAIDFORTEMPLATES
},
saveChanges: function(e, t) {

    var n = this;
    return e ? this.postSaveDesignRequest(e, t).then((function() {

        HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").refreshDesignMeta(e)
    })).catch((function(e) {

    n.logger.error(e);
    var t = "[Plugin editdesign]: save design failed";
    HSApp.App.getApp().errorLogger.push(t, {

        errorStack: new Error(t),
        description: t,
        errorInfo: {

            info: e,
            path: {

                file: "homestyler-tools-web/web/plugin/editdesign/api.js",
                functionName: "saveChanges()"
            }
    }
})
})) : (this.tempDesign = t, Promise.resolve())
},
setDocumentStatus: function(e) {

    HSApp.App.getApp().designMetadata.set("documentStatus", e)
},
postSaveDesignRequest: function(e, t) {

    if (!t) return Promise.resolve({

        erMessage: "no data to save:" + t.toString()
    });
var n = this.isTemplateDesignUser() ? 4 : 2;
return t.designType = n,
HSApp.Io.Request.Design.updateDesignByAssetId(e, t)
},
getfloorplanarea: function() {

    return HSApp.Util.Floorplan.getFloorplanArea()
},
getFloorplanGrossFloorArea: function(e) {

    return HSApp.Util.Floorplan.getFloorplanGrossFloorArea(e)
},
getFloorplanGrossInternalArea: function(e) {

    return HSApp.Util.Floorplan.getFloorplanGrossInternalArea(e)
},
getAttributes: function() {

    return this.getDesignMeta().get("attributes")  ||  {
    }
},
getAddress: function() {

    return this.getDesignMeta().get("address")  ||  {
    }
},
getAcsAssetId: function() {

    var e = this.getAttributes();
    return HSApp.Util.Url.getQueryStrings().acs_asset_id  ||  e.acs_asset_id  ||  null
},
getAcsProjectId: function() {

    var e = this.getAttributes(),
    t = HSApp.Util.Url.getQueryStrings();
    return e.acs_project_id  ||  t.acs_project_id  ||  null
},
getTemplateId: function() {

    return this.getAttributes().templateId  ||  null
},
loadAddressData: function() {

    var e = HSApp.Config.GET_NEW_ADDRESS_API + "pcd.json";
    return Object.keys(this.pcdData).length ? Promise.resolve(this.pcdData) : NWTK.ajax.get(e).then(function(e) {

        return this.pcdData = e, e
    }.bind(this)).catch((function(e) {

    return e
}))
},
loadNeighborhoodData: function(e) {

    var t = HSApp.Config.GET_ADDRESS_API + "neighbor" + e + ".js";
    return NWTK.ajax.get(t).then((function(e) {

        return e
    })).catch((function(e) {

    return e
}))
},
loadStyleData: function() {

    var e = this;
    return Object.keys(this.styleData).length ? Promise.resolve(this.styleData) : NWTK.mtop.Design.getDesignStyles().then((function(t) {

        var n = t.data;
        return t  &&  t.ret[0].includes("SUCCESS")  &&  n  &&  n.items ? (e.styleData = n.items.filter((function(e) {

            return "all"  ! ==   e.code
        })), e.styleData) : e.styleData
})).catch((function(e) {

return e
}))
}
}
}
