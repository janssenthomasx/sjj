/**
 * Module: module_386678
 * Original ID: 386678
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = {

    RATIO_LABEL: {

        FREE: "Unconstrained",
        ORIGIN: "Original Ratio",
        R_1_1: "1X1(Square)",
        R_4_3: "4X3",
        R_16_9: "16X9"
    },
defaultRatio: "ORIGIN",
init: function(e) {

    this.onRatioSelectorHandler = e.onRatioSelectorHandler,
    this.onTakeSnapshotBtnClk = e.onTakeSnapshotBtnClk,
    this.onCancelBtnClk = e.onCancelBtnClk,
    this.initString(),
    this.initOptionsInDropdown(),
    this.initEvent()
},
initOptionsInDropdown: function() {

    for (var e in this._$(".dropdown-menu").empty(), this.RATIO_LABEL) {

        var t = this.RATIO_LABEL[e],
        n = "<li data='#data' role='presentation'><a role='menuitem' href='javascript:void(0);
        '>#label</a></li>";
        n = n.replace("#data", e).replace("#label", t),
        this._$(".dropdown-menu").append($(n))
    }
this.updateUIByData(this.defaultRatio)
},
updateUIByData: function(e) {

    var t = this.RATIO_LABEL[e];
    this._$(".dropdown").attr("data", e),
    this._$(".dropdown .dropdown-toggle .utext").html(t)
},
initEvent: function() {

    var e = this;
    this._$("#ratioSelector").off("click").click((function() {

        e._$(".dropdown-menu").toggle()
    })),
this._$(".dropdown ul li").off("click").click((function() {

    e._$(".dropdown ul").hide();
    var t = $(this).attr("data");
    e.updateUIByData(t), e.onRatioSelectorHandler(t)
})),
this._$("#takeSnapshotBtn").off("click").click((function() {

    e.onTakeSnapshotBtnClk()
})),
this._$("#cancelBtn").off("click").click((function() {

    e.onCancelBtnClk()
}))
},
_$: function(e) {

    return e ? $(".snapshotBtnContanier").find(e) : $(".snapshotBtnContanier")
},
initString: function() {

    this.RATIO_LABEL.FREE = ResourceManager.getString("snapshot_crop_ratio_free"),
    this.RATIO_LABEL.ORIGIN = ResourceManager.getString("snapshot_crop_ratio_origin"),
    this.RATIO_LABEL.R_1_1 = ResourceManager.getString("snapshot_crop_ratio_square"),
    this._$("#takeSnapshotBtn").html(ResourceManager.getString("snapshot_crop_take_snapshot")),
    this._$("#cancelBtn").html(ResourceManager.getString("snapshot_crop_cancel")),
    this._$(".savesnapshot span").html(ResourceManager.getString("snapshot_crop_save_text"))
},
show: function() {

    this._$().show(),
    this.updateUIByData(this.defaultRatio)
},
hide: function() {

    this._$().hide(),
    this._$(".dropdown .dropdown-menu").hide()
},
getSnapshotSaveStatus: function() {

    return !!$("li.savesnapshot").is(":visible")  &&  this._$("input[name=savesnapshot]").is(":checked")
}
};
t.default = n
}
