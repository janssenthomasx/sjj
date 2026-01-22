/**
 * Module: BlockTypeEnum
 * Original ID: 734918
 * Exports: BlockTypeEnum
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.feedbackStateMap = t.feedbackListModalName = t.feedbackListLimit = t.feedbackEntryModalName = t.feedbackEntryModalData = t.feedbackEntryDataTypeMap = t.clientRecordingChannel = t.BlockTypeEnum = void 0;
var o = i(n(797560)),
a = n(873707),
r = t.BlockTypeEnum = function(e) {

    return e.radioBlock = "radioBlock",
    e.checkboxBlock = "checkboxBlock",
    e.textareaBlock = "textareaBlock",
    e.textareaeditBlock = "textareaeditBlock",
    e.uploadBlock = "uploadBlock",
    e.textBlock = "textBlock",
    e.switchBlock = "switchBlock",
    e.valueBlock = "valueBlock",
    e.buttonItemBlock = "buttonItemBlock",
    e.multipleCategoryOptions = "multipleCategoryOptions",
    e.uploadVideoBlock = "uploadVideoBlock",
    e
}({
});
t.feedbackEntryDataTypeMap = {

    MULTIPLE_OPTIONS: r.checkboxBlock,
    SINGLE_OPTION: r.radioBlock,
    TEXT: r.textareaBlock,
    IMAGE: r.uploadBlock,
    BUTTONITEM: r.buttonItemBlock,
    MULTIPLE_CATEGORY_OPTIONS: r.multipleCategoryOptions
},
t.feedbackStateMap = (0, o.default)((0, o.default)((0, o.default)((0, o.default)({
}, a.StateEnum.SUBMITTED, "plugin_feedback_list_state_submitted"), a.StateEnum.CLOSED, "plugin_feedback_list_state_closed"), a.StateEnum.COMPLETED, "plugin_feedback_list_state_completed"), a.StateEnum.PROCESSING, "plugin_feedback_list_state_processing"),
t.feedbackEntryModalData = [{

        type: r.radioBlock,
        name: "issueType",
        label: "问题类型",
        data: [{

                label: "缺陷",
                value: "BUG"
            },
        {

            label: "需求",
            value: "REQMT"
        }]
},
{

    type: r.checkboxBlock,
    name: "type",
    label: "问题分类",
    required: !0,
    data: [{

            label: "户型绘制",
            value: "type1"
        },
    {

        label: "墙体吸附",
        value: "type2"
    },
{

    label: "属性面板",
    value: "type3"
},
{

    label: "工具栏",
    value: "type4"
},
{

    label: "标尺",
    value: "type5"
},
{

    label: "模型相关",
    value: "type6"
},
{

    label: "灵感库",
    value: "type7"
},
{

    label: "视图",
    value: "type8"
},
{

    label: "搜索",
    value: "type9"
},
{

    label: "左键菜单",
    value: "type10"
},
{

    label: "漫游相机",
    value: "type11"
},
{

    label: "其他",
    value: "type12"
}]
},
{

    type: r.textareaeditBlock,
    name: "content",
    required: !0,
    label: "问题描述（支持文字和图片）",
    data: {

        placeholder: "请输入问题描述"
    }
},
{

    type: r.textareaBlock,
    name: "extraData.expectedResult",
    label: "期望结果",
    data: {

        placeholder: "请输入期望结果"
    }
},
{

    type: r.uploadBlock,
    name: "extraData.image",
    label: "上传图片（最多上传三张，选填）",
    data: {

        maxLen: 3
    }
}],
t.clientRecordingChannel = "ClientRecording",
t.feedbackEntryModalName = "feedback-entry-modal",
t.feedbackListModalName = "feedback-list-modal",
t.feedbackListLimit = 10
}
