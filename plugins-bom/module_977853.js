/**
 * Module: module_977853
 * Original ID: 977853
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(797560)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = n(a(903705)),
d = n(a(592297)),
p = n(a(989885));

function f(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function m(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? f(Object(a), !0).forEach((function(t) {

        (0, r.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : f(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function g(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var a;
        return (0, o.default)(this, t),
        (a = g(this, t))._app = e.app,
        a._creatingPanelDomNode = e.creatingPanelDomNode,
        a._pickImagePanelDomNode = e.pickImagePanelDomNode,
        a._catalogPlugin = e.catalogPlugin,
        a._downloadedCoverPicInfoList = void 0,
        a._signalSendingStylerTemplate = e.signalSendingStylerTemplate,
        a._templateRoomType = e.templateRoomType,
        a._callback = e.callback,
        a._signalTemplateDesignToLog = e.signalTemplateDesignToLog,
        a._onCreatingPanelCancel = a._onCreatingPanelCancel.bind(a),
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._getRoomsListData(),
            t = p.default.getAvailableRoomTypeList_(),
            a = p.default.getRoomStyleAttribute_(),
            n = p.default.getInvalidRoomTypeSet_(),
            r = this._app.designMetadata.get("basicAttributes"),
            o = r  &&  r.style,
            i = o  &&  o.code,
            l = React.createElement(u.default, {

                originalRoomListData: e,
                roomTypeList: t,
                defaultStyle: i,
                roomStylerAttribute: a,
                invalidRoomTypeSet: n,
                submitNotify: this._onCreatingPanelSubmit.bind(this),
                cancelNotify: this._onCreatingPanelCancel,
                requestPictureNotify: this._onRequestPicture.bind(this)
            });
        ReactDOM.render(l, this._creatingPanelDomNode), this._handleCreateTemplateDesignTrackLog({

            triggerType: "start"
        })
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

key: "_onCreatingPanelSubmit",
value: function(e) {

    ReactDOM.unmountComponentAtNode(this._creatingPanelDomNode), this._executeSendingToServer(e), this.mgr.complete(this)
}
}, {

key: "_showMsgTips",
value: function(e, t) {

    var a = this,
    n = '<span class="action">'.concat(ResourceManager.getString("autostyler_creating_panel_submit_retry_hint"), "</span>");
    LiveHint.show(ResourceManager.getString(e), 3e3, (function() {

        LiveHint.show(ResourceManager.getString("autostyler_creating_panel_wait_backend_hint"), void 0, void 0, {

            canclose: !1,
            status: LiveHint.statusEnum.loading
        }), a._send(t)
}), {

canclose: !0,
status: LiveHint.statusEnum.canops,
append: n,
effect: "shake"
})
}
}, {

key: "_send",
value: function(e) {

    var t = this;
    return this._sendToServer(e.designUrl, e.dataArr).then((function(a) {

        return LiveHint.hide(), a  &&  a[0]  &&  a[0].ret  &&  a[0].ret[0]  &&  a[0].ret[0].includes("SUCCESS") ? LiveHint.show(ResourceManager.getString("autostyler_creating_panel_submit_success_hint"), 2500, void 0, {

            canclose: !0,
            status: LiveHint.statusEnum.completed
        }) : t._showMsgTips("livehint_autotyler_upload_design_warning", e), Promise.resolve()
})).catch((function() {

return LiveHint.hide(), t._showMsgTips("autostyler_creating_panel_submit_failed_hint", e), t._handleCreateTemplateDesignTrackLog({

    status: "fail"
}), Promise.reject(new Error({

sendingErrorReason: "sendErr"
}))
}))
}
}, {

key: "_executeSendingToServer",
value: function(e) {

    var t = this,
    a = function(e) {

        var n = e.dataArr.map((function(e) {

            if (e.checked) {

                var a = t._downloadedCoverPicInfoList.find((function(t) {

                    return t.id   == =  e.picInfo.id
                }));
            return m(m({
            }, e), {
        }, {

        picInfo: {

            id: a.id,
            url: a.originUrl,
            isoRenderingUid: a.id,
            isoRenderingType: a.renderingType,
            isoVersion: a.designVersion
        }
})
}
return e
})),
r = e.floorplan.saveToString({

    ignoreMixPaintTextureURI: !0
});
HSApp.Io.Request.Design.uploadFile(r, {

    contentType: "application/json"
}).then((function(e) {

return t._send({

    designUrl: e,
    dataArr: n
})
})).catch((function(n) {

if ("sendErr"  ! ==   n.sendingErrorReason) {

    LiveHint.hide();
    var r = ResourceManager.getString("autostyler_creating_panel_submit_retry_hint"),
    o = '<span class="action">'.concat(r, "</span>");
    LiveHint.show(ResourceManager.getString("autostyler_creating_panel_submit_failed_hint"), 3e3, (function() {

        LiveHint.show(ResourceManager.getString("autostyler_creating_panel_wait_backend_hint"), void 0, void 0, {

            canclose: !1,
            status: LiveHint.statusEnum.loading
        }), a(e)
}), {

canclose: !0,
status: LiveHint.statusEnum.canops,
append: o,
effect: "shake"
})
}
t._handleCreateTemplateDesignTrackLog({

    status: "fail"
})
}))
};
LiveHint.show(ResourceManager.getString("autostyler_creating_panel_wait_backend_hint"), void 0, void 0, {

    canclose: !1,
    status: LiveHint.statusEnum.loading
}), a({

floorplan: this._app.floorplan,
dataArr: e
})
}
}, {

key: "_onCreatingPanelCancel",
value: function() {

    ReactDOM.unmountComponentAtNode(this._creatingPanelDomNode), this.mgr.complete(this), this._handleCreateTemplateDesignTrackLog({

        status: "cancel"
    })
}
}, {

key: "_onRequestPicture",
value: function(e, t, a, n) {

    var r = this;
    this.currentRoom = n;
    var o = React.createElement(d.default, {

        uploadNotify: function() {

            ReactDOM.unmountComponentAtNode(r._pickImagePanelDomNode), p.default.uploadPictureToS3_(adskUser.sid, {

                beforeSendingToServerCallback: t
            }).then((function(t) {

            var a = t ? HSApp.Util.Image.getOssImageUrlWithSize(t, 320, 180, "lfit") : t;
            e.addData("hasError", !1), e.addData("picUrl", a), e.addData("picId", void 0), e.commit()
        })).catch((function() {

        e.addData("hasError", !0), e.commit()
    }))
},
submitNotify: function(t) {

    ReactDOM.unmountComponentAtNode(r._pickImagePanelDomNode), e.addData("hasError", !1), e.addData("picUrl", t.url), e.addData("picId", t.id), e.commit()
},
cancelNotify: function() {

    ReactDOM.unmountComponentAtNode(r._pickImagePanelDomNode)
},
willMountNotify: this._onPickImagePanelWillMount.bind(this),
closeParentPanel: this._onCreatingPanelCancel
});
ReactDOM.render(o, this._pickImagePanelDomNode)
}
}, {

key: "filterPicInfoList",
value: function() {

    var e, t = this;
    return null  !=  this  &&  null  ! ==   (e = this.currentRoom)  &&  void 0  ! ==   e  &&  e.id  &&  this._downloadedCoverPicInfoList ? this._downloadedCoverPicInfoList.filter((function(e) {

        var a;
        return t.currentRoom.id.toString()   == =  (null   == =  (a = e.roomId)  ||  void 0   == =  a ? void 0 : a.toString())
    })) : this._downloadedCoverPicInfoList
}
}, {

key: "_onPickImagePanelWillMount",
value: function(e) {

    var t = this;
    if (this._downloadedCoverPicInfoList) e.setPictureList_(this.filterPicInfoList());
    else {

        var a = this._app.designMetadata.get("designId");
        p.default.getRenderedPicturesFromServer_(a).then((function(a) {

            t._downloadedCoverPicInfoList = a, e.setPictureList_(t.filterPicInfoList())
        })).catch((function() {

        e.setPictureList_([])
    }))
}
}
}, {

key: "_getRoomsListData",
value: function() {

    var e, t, a = [],
    n = this._app.floorplan,
    r = this._app.designMetadata.get("designName"),
    o = ResourceManager.getString("autostyler_creating_panel_name_placehold"),
    i = 0;
    n.forEachRoom((function(l) {

        if (i  +=  HSCore.Util.Room.getArea(l), !HSCore.Util.Room.isSmallRoom(l)) {

            var c = l.roomType;
            e = c  &&  HSApp.Util.Room.isAvailableRoomType(c), t = r  ||  o;
            var s = {

                id: l.ID,
                checked: !1,
                name: t,
                areaInfo: {

                    area: HSCore.Util.Room.getArea(l),
                    displayUnit: n.displayAreaUnit,
                    precisionDigits: n.displayAreaPrecisionDigits
                },
            roomTypeId: e ? c : HSCore.Model.RoomTypeEnum.none,
            picInfo: {

                id: void 0,
                url: ""
            }
    };
a.push(s)
}
}), this);
var l = this._getWholehouseInfo(i);
return a.unshift(l), a
}
}, {

key: "_getWholehouseInfo",
value: function(e) {

    var t = this._app.floorplan,
    a = this._app.designMetadata.get("designName"),
    n = ResourceManager.getString("autostyler_creating_panel_name_placehold");
    return {

        checked: "wholeHouse"   == =  this._templateRoomType,
        name: a  ||  n,
        areaInfo: {

            area: e,
            displayUnit: t.displayAreaUnit,
            precisionDigits: t.displayAreaPrecisionDigits
        },
    roomTypeId: ResourceManager.getString("model_wholehouse"),
    picInfo: {

        id: void 0,
        url: ""
    },
wholehouse: !0
}
}
}, {

key: "_sendToServer",
value: function(e, t) {

    var a = this,
    n = t.filter((function(e) {

        return e.checked
    })).map((function(n) {

    return n.wholehouse ? a.handleWholehouse(t) : a.handleSinglehouse(e, n)
}));
return this._addCustomizedProducts(n)
}
}, {

key: "_getUserSessionId",
value: function() {

    var e = adskUser.getUserSessionId();
    return e ? Promise.resolve(e) : Promise.reject("not loggedin")
}
}, {

key: "_addCustomizedProducts",
value: function(e) {

    var t = this,
    a = HSApp.App.getApp().designMetadata.get("designVersion");
    return this._getUserSessionId().then((function() {

        return Promise.all(e.map((function(e) {

            var t = {

                name: e.name,
                roomCategory: e.roomCount ? 1 : 2,
                roomType: "",
                roomStyle: e.style,
                bedroomNum: e.bedroomNum,
                bathroomNum: e.bathroomNum,
                livingroomNum: e.livingroomNum,
                area: e.wholeArea,
                isoUrl: e.thumb,
                originDesignId: e.designId,
                originDesignVersion: a ? 1 * a.substr(1) : 0,
                coverUrl: e.thumb
            };
        if (!e.roomCount) {

            var n = e.attributes.find((function(e) {

                return e.id   == =  HSApp.PartnerConfig.PRODUCTS_ROOM_STYLE
            })),
        r = e.free ? JSON.parse(e.free) : {
        };
    t.area = r.area, t.roomType = r.roomType, t.originDesignId = r.designId, t.roomStyle = n ? n.values[0].id : "other", "fp"  ! ==   HSApp.Config.TENANT ? t.singleRoomId = r.roomId : t.roomId = r.roomId
}
return NWTK.mtop.Catalog.createStyler({

    data: t
})
}))).then((function(a) {

return setTimeout((function() {

    t._callback()
}), 2e3), t._handleCreateTemplateDesignTrackLog({

originData: e,
queryResult: a
}), a
}))
}))
}
}, {

key: "_handleCreateTemplateDesignTrackLog",
value: function(e) {

    var t = e.triggerType,
    a = void 0   == =  t ? "end" : t,
    n = e.originData,
    r = e.queryResult,
    o = e.status,
    i = void 0   == =  o ? "success" : o;
    this._signalTemplateDesignToLog.dispatch({

        logType: "create",
        data: {

            triggerType: a,
            status: i,
            queryResult: r,
            originData: n
        }
})
}
}, {

key: "handleSinglehouse",
value: function(e, t) {

    var a;
    return a = {

        id: this._app.designMetadata.get("designId"),
        roomId: t.id,
        templateName: t.name,
        area: t.area,
        roomType: t.roomTypeId,
        roomStyle: t.roomStyleId,
        designId: this._app.designMetadata.get("designId"),
        designUrl: e,
        thumb: t.picInfo.url,
        usePostProcess: !0,
        templateData: void 0
    }, p.default.getSendingStylerTemplateData_(a)
}
}, {

key: "handleWholehouse",
value: function(e) {

    var t = [],
    a = e.slice(0, 1)[0],
    n = this._app.designMetadata.get("basicAttributes"),
    r = n  &&  n.bedroomNum ? n.bedroomNum : 0,
    o = n  &&  n.livingroomNum ? n.livingroomNum : 0,
    i = n  &&  n.bathroomNum ? n.bathroomNum : 0;
    t = {

        designId: this._app.designMetadata.get("designId"),
        name: a.name,
        thumb: a.picInfo.url,
        style: a.roomStyleId,
        wholeArea: a.area.toString(),
        bedroomNum: Number(r),
        livingroomNum: Number(o),
        bathroomNum: Number(i)
    };
var l = [],
c = e.slice(1),
s = {
};
return c.forEach((function(e) {

    s = {

        roomId: e.id,
        name: e.name,
        style: e.roomStyleId,
        roomType: e.roomTypeId,
        area: e.area.toString(),
        thumb: e.picInfo.url
    }, l.push(s)
})), t.roomCount = l.length, p.default.getSendingWholehouseTemplateData_(t)
}
}, {

key: "saveTolocal",
value: function(e) {

    var t = "datatosendbox-".concat((new Date).toUTCString(), ".json"),
    a = JSON.stringify(e),
    n = new Blob([a], {

        type: "text/plain;
        charset=".concat(document.characterSet)
    });
saveAs(n, t)
}
}, {

key: "getDescription",
value: function() {

    return "创建样板间"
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
