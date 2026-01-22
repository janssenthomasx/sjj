/**
 * Module: module_621278
 * Original ID: 621278
 */

e => {

    "use strict";
    e.exports = JSON.parse('{
        "children":[{
                "comment":"///////////////////////Created by Jeff Shen////////////////////////////////", "_des":"左侧板_编号1", "localId":"id_bd1", "parameters":{
                    "XLength":"id_bd1_w", "YLength":"id_bd1_d", "ZLength":"id_bd1_h", "x":"id_bd1_x", "y":"id_bd1_y", "z":"id_bd1_z"
                }, "type":"box"
        }, {
        "_des":"背板_编号2", "localId":"id_bd2", "parameters":{
            "XLength":"id_bd2_w", "YLength":"id_bd2_d", "ZLength":"id_bd2_h", "x":"id_bd2_x", "y":"id_bd2_y", "z":"id_bd2_z"
        }, "type":"box"
}, {
"_des":"右侧板_编号3", "localId":"id_bd3", "parameters":{
    "XLength":"id_bd3_w", "YLength":"id_bd3_d", "ZLength":"id_bd3_h", "x":"id_bd3_x", "y":"id_bd3_y", "z":"id_bd3_z"
}, "type":"box"
}, {
"_des":"底板_编号4", "localId":"id_bd4", "parameters":{
    "height":"id_bd4_h", "paths":[["id_bd4_pt4", "id_bd4_pt3", "id_bd4_pt2", "id_bd4_pt1"]]
}, "type":"extrude"
}], "constraints":[{
"comment1":"/////////////////外部使用的固定变量名的变量赋值在此/////////////////////////////////////////////////", "comment2":"详情参考wiki: http://wiki-dev.shejijia.com:8090/pages/viewpage.action?pageId=13486007////////////////", "_des":"左侧板_1", "localId":"id_bd1_w_eq", "type":"position", "equation":"id_bd1_w = ID_board_thickness"
}, {
"_des":"背板_2", "localId":"id_bd2_d_eq", "type":"position", "equation":"id_bd2_d = ID_backboard_thickness"
}, {
"_des":"右侧板_3", "localId":"id_bd3_w_eq", "type":"position", "equation":"id_bd3_w = ID_board_thickness"
}, {
"_des":"底板_4", "localId":"id_bd4_h_eq", "type":"position", "equation":"id_bd4_h = ID_board_thickness"
}, {
"_des":"后档_5", "localId":"id_bd5_h_eq", "type":"position", "equation":"id_bd5_h = ID_board_thickness"
}, {
"comment1":"////////////////通过控制参数计算1号板(左侧板）的位置和尺寸参数//////////////////////////////////////////", "comment2":"////////////////左侧板有5个自适应参数，d, h, x, y, z////////////////////////////////////////////////////////", "_des":"计算d", "localId":"id_bd1_d_eq", "type":"position", "equation":"id_bd1_d = ID_D"
}, {
"_des":"计算h", "localId":"id_bd1_h_eq", "type":"position", "equation":"id_bd1_h = ID_H"
}, {
"_des":"计算x", "localId":"id_bd1_x_eq", "type":"position", "equation":"id_bd1_x = - ID_W / 2 + id_bd1_w / 2"
}, {
"_des":"计算y", "localId":"id_bd1_y_eq", "type":"position", "equation":"id_bd1_y = 0"
}, {
"_des":"计算z", "localId":"id_bd1_z_eq", "type":"position", "equation":"id_bd1_z = 0"
}, {
"comment1":"////////////////通过控制参数计算2号板(背板）的位置和尺寸参数//////////////////////////////////////////", "comment2":"////////////////背板有5个自适应参数，w, h, x, y, z////////////////////////////////////////////////////////", "_des":"计算w", "localId":"id_bd2_w_eq", "type":"position", "equation":"id_bd2_w = ID_W - id_bd1_w - id_bd3_w + ID_backboard_offset_side + ID_backboard_offset_side"
}, {
"_des":"计算h", "localId":"id_bd2_h_eq", "type":"position", "equation":"id_bd2_h = ID_H - ID_board_thickness "
}, {
"_des":"计算x", "localId":"id_bd2_x_eq", "type":"position", "equation":"id_bd2_x = 0"
}, {
"_des":"计算y", "localId":"id_bd2_y_eq", "type":"position", "equation":"id_bd2_y = ID_D / 2 - id_bd2_d / 2"
}, {
"_des":"计算z", "localId":"id_bd2_z_eq", "type":"position", "equation":"id_bd2_z = id_bd4_h - ID_backboard_offset_bottom"
}, {
"comment1":"////////////////通过控制参数计算3号板(右侧板）的位置和尺寸参数//////////////////////////////////////////", "comment2":"////////////////右侧板有5个自适应参数，d, h, x, y, z////////////////////////////////////////////////////////", "_des":"计算d", "localId":"id_bd3_d_eq", "type":"position", "equation":"id_bd3_d = ID_D"
}, {
"_des":"计算h", "localId":"id_bd3_h_eq", "type":"position", "equation":"id_bd3_h = ID_H"
}, {
"_des":"计算x", "localId":"id_bd3_x_eq", "type":"position", "equation":"id_bd3_x = ID_W / 2 - id_bd3_w / 2"
}, {
"_des":"计算y", "localId":"id_bd3_y_eq", "type":"position", "equation":"id_bd3_y = 0"
}, {
"_des":"计算z", "localId":"id_bd3_z_eq", "type":"position", "equation":"id_bd3_z = 0"
}, {
"comment1":"////////////////通过控制参数计算4号板(底板）的位置和尺寸参数//////////////////////////////////////////", "comment2":"////////////////底板有12个自适应参数，pt4 * 3////////////////////////////////////////////////////////", "_des":"------计算pt1_x-------------------", "localId":"id_bd4_pt1_x_eq", "type":"position", "equation":"id_bd4_pt1_x = ID_W / 2 - id_bd3_w"
}, {
"_des":"计算pt1_y", "localId":"id_bd4_pt1_y_eq", "type":"position", "equation":"id_bd4_pt1_y = - ID_D / 2"
}, {
"_des":"计算pt1_z", "localId":"id_bd4_pt1_z_eq", "type":"position", "equation":"id_bd4_pt1_z = 0"
}, {
"_des":"------计算pt2_x---------------------", "localId":"id_bd4_pt2_x_eq", "type":"position", "equation":"id_bd4_pt2_x = - ID_W / 2 + id_bd1_w"
}, {
"_des":"计算pt2_y", "localId":"id_bd4_pt2_y_eq", "type":"position", "equation":"id_bd4_pt2_y = - ID_D / 2"
}, {
"_des":"计算pt2_z", "localId":"id_bd4_pt2_z_eq", "type":"position", "equation":"id_bd4_pt2_z = 0"
}, {
"_des":"------计算pt3_x---------------------", "localId":"id_bd4_pt3_x_eq", "type":"position", "equation":"id_bd4_pt3_x = - ID_W / 2 + id_bd1_w"
}, {
"_des":"计算pt3_y", "localId":"id_bd4_pt3_y_eq", "type":"position", "equation":"id_bd4_pt3_y = ID_D / 2"
}, {
"_des":"计算pt3_z", "localId":"id_bd4_pt3_z_eq", "type":"position", "equation":"id_bd4_pt3_z = 0"
}, {
"_des":"------计算pt4_x---------------------", "localId":"id_bd4_pt4_x_eq", "type":"position", "equation":"id_bd4_pt4_x = ID_W / 2 - id_bd3_w"
}, {
"_des":"计算pt4_y", "localId":"id_bd4_pt4_y_eq", "type":"position", "equation":"id_bd4_pt4_y = ID_D / 2"
}, {
"_des":"计算pt4_z", "localId":"id_bd4_pt4_z_eq", "type":"position", "equation":"id_bd4_pt4_z = 0"
}], "localId":"id_cabinet_drawer_body", "material":"06362a16-d2d5-4fc9-a6fe-eef0f0ce0687", "parameters":{
"XLength":"ID_W", "YLength":"ID_D", "ZLength":"ID_H", "x":"ID_X", "y":"ID_Y", "z":"ID_Z"
}, "resources":[], "states":[{
    "comments":"////////////柜体全局控制参数，统一名字，方便程序使用///////////////////////////////////////////////////////////////////////////////////////////////////", "comment1":"详情参考wiki: http://wiki-dev.shejijia.com:8090/pages/viewpage.action?pageId=13486007/////////////////跟这个页面保持同步///////////////////////////////", "_des":"柜体全局坐标x", "isCtlParam":true, "localId":"ID_X", "value":0
}, {
"_des":"柜体全局坐标y", "isCtlParam":true, "localId":"ID_Y", "value":0
}, {
"_des":"柜体全局坐标z", "isCtlParam":true, "localId":"ID_Z", "value":0
}, {
"_des":"宽", "isCtlParam":true, "localId":"ID_W", "value":0.45
}, {
"_des":"深", "isCtlParam":true, "localId":"ID_D", "value":0.4
}, {
"_des":"高", "isCtlParam":true, "localId":"ID_H", "value":0.2
}, {
"_des":"门板厚度", "isCtlParam":true, "localId":"ID_door_thickness", "value":0.018
}, {
"_des":"柜板厚度", "isCtlParam":true, "localId":"ID_board_thickness", "value":0.02
}, {
"_des":"背板厚度", "isCtlParam":true, "localId":"ID_backboard_thickness", "value":0.02
}, {
"_des":"背板顶部嵌入它板的深度", "isCtlParam":true, "localId":"ID_backboard_offset_up", "value":0.003
}, {
"_des":"背板底部嵌入它板的深度", "isCtlParam":true, "localId":"ID_backboard_offset_bottom", "value":0.003
}, {
"_des":"背板左侧及右侧嵌入它板的深度", "isCtlParam":true, "localId":"ID_backboard_offset_side", "value":0.003
}, {
"_des":"背板的标称高度", "isCtlParam":true, "localId":"ID_backboard_stdh_input", "value":0
}, {
"comments":"///////////1号板：左侧板。参数总数：6/////////////////////////////////////////////////", "_des":"宽", "isCtlParam":false, "localId":"id_bd1_w", "value":0
}, {
"_des":"深", "isCtlParam":false, "localId":"id_bd1_d", "value":0
}, {
"_des":"高", "isCtlParam":false, "localId":"id_bd1_h", "value":0
}, {
"_des":"x", "isCtlParam":false, "localId":"id_bd1_x", "value":0
}, {
"_des":"y", "isCtlParam":false, "localId":"id_bd1_y", "value":0
}, {
"_des":"z", "isCtlParam":false, "localId":"id_bd1_z", "value":0
}, {
"comments":"///////////2号板：背板。参数总数：6//////////////////////////////////////", "_des":"宽", "isCtlParam":false, "localId":"id_bd2_w", "value":0
}, {
"_des":"深", "isCtlParam":false, "localId":"id_bd2_d", "value":0
}, {
"_des":"高", "isCtlParam":false, "localId":"id_bd2_h", "value":0
}, {
"_des":"x", "isCtlParam":false, "localId":"id_bd2_x", "value":0
}, {
"_des":"y", "isCtlParam":false, "localId":"id_bd2_y", "value":0
}, {
"_des":"z", "isCtlParam":false, "localId":"id_bd2_z", "value":0
}, {
"comments":"///////////3号板：右侧板。参数总数：6////////////////////////////////////////////////////////", "_des":"宽", "isCtlParam":false, "localId":"id_bd3_w", "value":0
}, {
"_des":"深", "isCtlParam":false, "localId":"id_bd3_d", "value":0
}, {
"_des":"高", "isCtlParam":false, "localId":"id_bd3_h", "value":0
}, {
"_des":"x", "isCtlParam":false, "localId":"id_bd3_x", "value":0
}, {
"_des":"y", "isCtlParam":false, "localId":"id_bd3_y", "value":0
}, {
"_des":"z", "isCtlParam":false, "localId":"id_bd3_z", "value":0
}, {
"comments":"///////////4号板：底板。参数总数：pt4 * 3 + h = 13/////////////////////////////////////////////////////////////////", "_des":"----------pt1---------------------", "localId":"id_bd4_pt1", "type":"point", "value":{
    "x":"id_bd4_pt1_x", "y":"id_bd4_pt1_y", "z":"id_bd4_pt1_z"
}}, {
"_des":"pt1_x", "isCtlParam":false, "localId":"id_bd4_pt1_x", "value":0
}, {
"_des":"pt1_y", "isCtlParam":false, "localId":"id_bd4_pt1_y", "value":0
}, {
"_des":"pt1_z", "isCtlParam":false, "localId":"id_bd4_pt1_z", "value":0
}, {
"_des":"-----------pt2--------------------", "localId":"id_bd4_pt2", "type":"point", "value":{
    "x":"id_bd4_pt2_x", "y":"id_bd4_pt2_y", "z":"id_bd4_pt2_z"
}}, {
"_des":"pt2_x", "isCtlParam":false, "localId":"id_bd4_pt2_x", "value":0
}, {
"_des":"pt2_y", "isCtlParam":false, "localId":"id_bd4_pt2_y", "value":0
}, {
"_des":"pt2_z", "isCtlParam":false, "localId":"id_bd4_pt2_z", "value":0
}, {
"_des":"------------pt3-------------------", "localId":"id_bd4_pt3", "type":"point", "value":{
    "x":"id_bd4_pt3_x", "y":"id_bd4_pt3_y", "z":"id_bd4_pt3_z"
}}, {
"_des":"pt3_x", "isCtlParam":false, "localId":"id_bd4_pt3_x", "value":0
}, {
"_des":"pt3_y", "isCtlParam":false, "localId":"id_bd4_pt3_y", "value":0
}, {
"_des":"pt3_z", "isCtlParam":false, "localId":"id_bd4_pt3_z", "value":0
}, {
"_des":"--------------pt4-----------------", "localId":"id_bd4_pt4", "type":"point", "value":{
    "x":"id_bd4_pt4_x", "y":"id_bd4_pt4_y", "z":"id_bd4_pt4_z"
}}, {
"_des":"pt4_x", "isCtlParam":false, "localId":"id_bd4_pt4_x", "value":0
}, {
"_des":"pt4_y", "isCtlParam":false, "localId":"id_bd4_pt4_y", "value":0
}, {
"_des":"pt4_z", "isCtlParam":false, "localId":"id_bd4_pt4_z", "value":0
}, {
"_des":"高", "isCtlParam":false, "localId":"id_bd4_h", "value":0
}, {
"comments":"///////////4号板：顶板。参数总数：pt4 * 3 + h = 13/////////////////////////////////////////////////////////////////", "_des":"----------pt1---------------------", "localId":"id_bd5_pt1", "type":"point", "value":{
    "x":"id_bd5_pt1_x", "y":"id_bd5_pt1_y", "z":"id_bd5_pt1_z"
}}, {
"_des":"pt1_x", "isCtlParam":false, "localId":"id_bd5_pt1_x", "value":0
}, {
"_des":"pt1_y", "isCtlParam":false, "localId":"id_bd5_pt1_y", "value":0
}, {
"_des":"pt1_z", "isCtlParam":false, "localId":"id_bd5_pt1_z", "value":0
}, {
"_des":"-----------pt2--------------------", "localId":"id_bd5_pt2", "type":"point", "value":{
    "x":"id_bd5_pt2_x", "y":"id_bd5_pt2_y", "z":"id_bd5_pt2_z"
}}, {
"_des":"pt2_x", "isCtlParam":false, "localId":"id_bd5_pt2_x", "value":0
}, {
"_des":"pt2_y", "isCtlParam":false, "localId":"id_bd5_pt2_y", "value":0
}, {
"_des":"pt2_z", "isCtlParam":false, "localId":"id_bd5_pt2_z", "value":0
}, {
"_des":"------------pt3-------------------", "localId":"id_bd5_pt3", "type":"point", "value":{
    "x":"id_bd5_pt3_x", "y":"id_bd5_pt3_y", "z":"id_bd5_pt3_z"
}}, {
"_des":"pt3_x", "isCtlParam":false, "localId":"id_bd5_pt3_x", "value":0
}, {
"_des":"pt3_y", "isCtlParam":false, "localId":"id_bd5_pt3_y", "value":0
}, {
"_des":"pt3_z", "isCtlParam":false, "localId":"id_bd5_pt3_z", "value":0
}, {
"_des":"--------------pt4-----------------", "localId":"id_bd5_pt4", "type":"point", "value":{
    "x":"id_bd5_pt4_x", "y":"id_bd5_pt4_y", "z":"id_bd5_pt4_z"
}}, {
"_des":"pt4_x", "isCtlParam":false, "localId":"id_bd5_pt4_x", "value":0
}, {
"_des":"pt4_y", "isCtlParam":false, "localId":"id_bd5_pt4_y", "value":0
}, {
"_des":"pt4_z", "isCtlParam":false, "localId":"id_bd5_pt4_z", "value":0
}, {
"_des":"高", "isCtlParam":false, "localId":"id_bd5_h", "value":0
}], "type":"passembly", "meta":{
"magic":"cabinetteamrocks", "contentType":"cbnt drawer body"
}}')
}
