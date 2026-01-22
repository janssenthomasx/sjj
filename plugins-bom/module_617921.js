/**
 * Module: module_617921
 * Original ID: 617921
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = n(a(592297)),
u = n(a(395049)),
d = n(a(989885));

function p(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = p(this, t))._app = e.app,
        a._editingPanelDomNode = e.editingPanelDomNode,
        a._pickImagePanelDomNode = e.pickImagePanelDomNode,
        a._catalogPlugin = e.catalogPlugin,
        a._signalSendingStylerTemplate = e.signalSendingStylerTemplate,
        a._customizedUIArr = e.customizedUIArr,
        a._productMeta = e.productMeta,
        a._customizedUIArr.forEach((function(e) {

            e.bindData(a._productMeta)
        })),
    a._downloadedCoverPicInfoList = void 0,
    a.wholehouseFlag = !1,
    a.callbaclk = e.callback,
    a
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            this._catalogPlugin.closeIndependent();
            var t = this._productMeta,
            a = "",
            n = "",
            r = "",
            o = {
            };
        "fp"   == =  HSApp.Config.TENANT ? o.templateId = this._productMeta.id : o.roomId = this._productMeta.id, NWTK.mtop.Catalog.getMyStylerProductDetail({

            data: o
        }).then((function(e) {

        var t = HSApp.App.getApp(),
        o = "fp"   == =  HSApp.Config.TENANT ? "roomType" : "房间类型",
        i = "fp"   == =  HSApp.Config.TENANT ? "roomStyle" : "房间风格";
        return a = HSApp.Catalog.BaseApiManager.getInstance().Utils.getAttributesFirstId(e.data.attributes, i), n = HSApp.Catalog.BaseApiManager.getInstance().Utils.getAttributesFirstId(e.data.attributes, o), r = e.data.customizedRoom.roomId, t.catalogManager.getProductBySeekId(e.data.id, {

            data: e.data
        }, HSCatalog.OriginalMetaCreatorType.Local, HSCatalog.MetaCreatorType.Generic, !0)
})).then((function(o) {

var i;
o.roomStyle = a  ||  "", o.roomType = n  ||  "", o.roomId = r  ||  "", Object.assign(o.userFreeData, t.userFreeData);
var l = d.default.getAvailableRoomTypeList_(),
c = d.default.getInvalidRoomTypeSet_(),
s = !1;
o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.FullRoom) ? s = !0 : o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.StylerTemplate)  &&  (s = !1), e.wholehouseFlag = s, e._originalData = {

    name: o.name,
    roomType: n,
    picUrl: e._getImgScr(null   == =  (i = o.images)  ||  void 0   == =  i ? void 0 : i[0])
}, e._customizedUIArr.forEach((function(e) {

e.bindData(o)
})), e.roomId = o.roomId;
var p = React.createElement(u.default, {

    initialName: e._originalData.name,
    initialRoomTypeId: e._originalData.roomType,
    customizedUIWithValueList: e._customizedUIArr,
    initialPicInfo: {

        id: "",
        url: e._originalData.picUrl
    },
roomTypeList: l,
invalidRoomTypeIdSet: c,
saveNotify: e._onEditingPanelSave.bind(e),
cancelNotify: function() {

    ReactDOM.unmountComponentAtNode(e._editingPanelDomNode), e.mgr.complete(e)
},
requestPictureNotify: e._onRequestPicture.bind(e),
wholehouseFlag: e.wholehouseFlag
});
ReactDOM.render(p, e._editingPanelDomNode)
}))
}
}, {

key: "onReceive",
value: function() {

    return !0
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_getImgScr",
value: function(e) {

    return e ? HSApp.Util.Image.getOssImageUrlWithSize(e, 320, 180, "fill") : ""
}
}, {

key: "_getWholhouseEditServerData",
value: function(e, t) {

    var a, n = {
    };
this._customizedUIArr.forEach((function(e) {

    e.writeResult(n)
}));
var r = {

    id: e.id,
    name: t.name,
    style: n.ezhomeRoomStyle
},
o = null   == =  (a = this._downloadedCoverPicInfoList)  ||  void 0   == =  a ? void 0 : a.find((function(e) {

    return e.id   == =  t.picInfo.id
}));
return o  &&  Object.assign(r, {

    thumb: o.originUrl,
    isoRenderingUid: o.id,
    isoRenderingType: o.renderingType,
    isoVersion: o.designVersion
}), r
}
}, {

key: "_getSinglehouseEditServerData",
value: function(e, t, a) {

    var n, r = e.userFreeData,
    o = {

        id: e.id,
        roomId: r.roomId,
        templateName: t.name,
        area: r.area,
        roomType: t.roomTypeId,
        designId: r.designId,
        designUrl: r.designUrl,
        usePostProcess: a,
        templateData: r.templateData
    },
i = null   == =  (n = this._downloadedCoverPicInfoList)  ||  void 0   == =  n ? void 0 : n.find((function(e) {

    return e.id   == =  t.picInfo.id
}));
i  &&  Object.assign(o, {

    thumb: i.originUrl,
    isoRenderingUid: i.id,
    isoRenderingType: i.renderingType,
    isoVersion: i.designVersion
});
var l = d.default.getSendingStylerTemplateData_(o),
c = {
};
return this._customizedUIArr.forEach((function(e) {

    e.writeResult(c)
})), this._signalSendingStylerTemplate.dispatch({

customizedUIResultContainer: c,
dataToServer: l
}), l
}
}, {

key: "_onEditingPanelSave",
value: function(e) {

    var t, a, n;
    (ReactDOM.unmountComponentAtNode(this._editingPanelDomNode), this._originalData.name  ! ==   e.name  ||  this._originalData.roomType  ! ==   e.roomTypeId  ||  this._originalData.picUrl  ! ==   e.picInfo.url  ||  this._customizedUIArr.some((function(e) {

        return e.isChanged()
    })))  &&  (t = this._originalData.roomType  ! ==   e.roomTypeId  ||  this._customizedUIArr.some((function(e) {

    return e.isChanged()  &&  e.needPostProcess()
})), this.wholehouseFlag ? (a = this._getWholhouseEditServerData(this._productMeta, e), n = NWTK.api.catalog.UserDataCategoryType.MyWholehouseTemplate) : (a = this._getSinglehouseEditServerData(this._productMeta, e, t), n = NWTK.api.catalog.UserDataCategoryType.MySingleStylerTemplate), this._executeSendingToServer(this._productMeta.id, a, n));
this.mgr.complete(this)
}
}, {

key: "_executeSendingToServer",
value: function(e, t, a) {

    var n = this;
    LiveHint.show(ResourceManager.getString("autostyler_editing_panel_wait_backend_hint"), void 0, void 0, {

        canclose: !1,
        status: LiveHint.statusEnum.loading
    }), this._catalogPlugin.updateCustomizedProduct(e, t, a).then((function() {

    LiveHint.hide(), LiveHint.show(ResourceManager.getString("autostyler_editing_panel_submit_success_hint"), 2500, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.completed
    }), n.callbaclk  &&  n.callbaclk()
})).catch((function() {

LiveHint.hide();
var a = '<span class="action">'.concat(ResourceManager.getString("autostyler_editing_panel_submit_retry_hint"), "</span>");
LiveHint.show(ResourceManager.getString("autostyler_editing_panel_submit_failed_hint"), 3e3, (function() {

    n._executeSendingToServer(e, t)
}), {

canclose: !0,
status: LiveHint.statusEnum.canops,
append: a,
effect: "shake"
})
}))
}
}, {

key: "_onRequestPicture",
value: function(e, t) {

    var a = this,
    n = React.createElement(s.default, {

        uploadNotify: function() {

            ReactDOM.unmountComponentAtNode(a._pickImagePanelDomNode), d.default.uploadPictureToS3_(adskUser.sid, {

                beforeSendingToServerCallback: t
            }).then((function(t) {

            var a = t ? HSApp.Util.Image.getOssImageUrlWithSize(t, 320, 180, "lfit") : t;
            e.addData("hasError", !1), e.addData("picUrl", a), e.addData("picId", void 0), e.commit()
        })).catch((function() {

        e.addData("hasError", !0), e.commit()
    }))
},
submitNotify: function(t) {

    ReactDOM.unmountComponentAtNode(a._pickImagePanelDomNode), e.addData("hasError", !1), e.addData("picUrl", t.url), e.addData("picId", t.id), e.commit()
},
cancelNotify: function() {

    ReactDOM.unmountComponentAtNode(a._pickImagePanelDomNode)
},
willMountNotify: this._onPickImagePanelWillMount.bind(this)
});
ReactDOM.render(n, this._pickImagePanelDomNode)
}
}, {

key: "filterPicInfoList",
value: function() {

    var e = this;
    return null  !=  this  &&  this.roomId  &&  this._downloadedCoverPicInfoList ? this._downloadedCoverPicInfoList.filter((function(t) {

        var a;
        return e.roomId.toString()   == =  (null   == =  (a = t.roomId)  ||  void 0   == =  a ? void 0 : a.toString())
    })) : this._downloadedCoverPicInfoList
}
}, {

key: "_onPickImagePanelWillMount",
value: function(e) {

    var t = this;
    if (this._downloadedCoverPicInfoList) e.setPictureList_(this.filterPicInfoList());
    else {

        var a = this._productMeta.userFreeData;
        a.designId ? d.default.getRenderedPicturesFromServer_(a.designId).then((function(a) {

            t._downloadedCoverPicInfoList = a, e.setPictureList_(t.filterPicInfoList())
        })).catch((function() {

        e.setPictureList_([])
    })) : e.setPictureList_([])
}
}
}, {

key: "getDescription",
value: function() {

    return "编辑样板间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.TemplateDesign
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(HSApp.Cmd.Command)
}
