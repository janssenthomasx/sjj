/**
 * Module: module_542877
 * Original ID: 542877
 */

(A, t, e) => {

    (A.exports = e(986380)(!1)).push([A.id, '.homestyler-ui-components.homestyler-popover-item{
            position:absolute;
            top:0;
            left:0;
            margin:0;
            background:#fff;
            display:none;
            z-index:1150;
            border-radius:4px;
            box-shadow:0 2px 16px 0 rgba(144, 149, 163, .3);
            font-size:12px;
            line-height:16px;
            animation-duration:.2s
        }.homestyler-ui-components.homestyler-popover-item:before{
        position:absolute;top:-8px;right:-8px;bottom:-8px;left:-8px;z-index:-9999;opacity:.0001;content:" "
    }.homestyler-ui-components.homestyler-popover-item .homestyler-popover-content{
    position:relative;color:#19191e;padding:5px 8px;z-index:110;font-weight:200
}.homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-top, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-topLeft, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-topRight{
animation-name:homestylerPopoverDownIn
}.homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-bottom, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-bottomLeft, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-bottomRight{
animation-name:homestylerPopoverUpIn
}.homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-left, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-leftBottom, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-leftTop{
animation-name:homestylerPopoverRightIn
}.homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-right, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-rightBottom, .homestyler-ui-components.homestyler-popover-item-active.homestyler-popover-rightTop{
animation-name:homestylerPopoverLeftIn
}.homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-top, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-topLeft, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-topRight{
animation-name:homestylerPopoverDownOut
}.homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-bottom, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-bottomLeft, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-bottomRight{
animation-name:homestylerPopoverUpOut
}.homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-left, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-leftBottom, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-leftTop{
animation-name:homestylerPopoverRightOut
}.homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-right, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-rightBottom, .homestyler-ui-components.homestyler-popover-item-inactive.homestyler-popover-rightTop{
animation-name:homestylerPopoverLeftOut
}.homestyler-ui-components.homestyler-popover-item.dark{
background:rgba(0, 0, 0, .8)
}.homestyler-ui-components.homestyler-popover-item.dark .homestyler-popover-content{
color:#fff
}.homestyler-ui-components.homestyler-popover-item.dark .homestyler-popover-caret{
border-bottom:5px solid rgba(0, 0, 0, .8)
}.homestyler-popover-caret{
position:absolute;
z-index:100;
display:inline-block;
width:0;
height:0;
vertical-align:middle;
border-color:currentcolor transparent #fff;
border-style:dotted solid solid;
border-width:0 5px 5px;
-webkit-transform:rotate(1turn);
-ms-transform:rotate(1turn);
transform:rotate(1turn);
overflow:hidden
}.homestyler-popover-top .homestyler-popover-caret{
top:auto;
bottom:-5px;
transform:rotate(180deg)
}.homestyler-popover-bottom .homestyler-popover-caret{
top:-5px
}.homestyler-popover-bottom .homestyler-popover-caret, .homestyler-popover-top .homestyler-popover-caret{
left:50%;
margin-left:-5px
}.homestyler-popover-left .homestyler-popover-caret{
top:auto;
left:auto;
right:-7px;
transform:rotate(90deg)
}.homestyler-popover-right .homestyler-popover-caret{
right:auto;
left:-7px;
transform:rotate(-90deg)
}.homestyler-popover-left .homestyler-popover-caret, .homestyler-popover-right .homestyler-popover-caret{
top:50%;
margin-top:-2.5px
}.homestyler-popover-topRight .homestyler-popover-caret{
right:20%;
margin-top:-2.5px
}.homestyler-popover-topLeft .homestyler-popover-caret{
left:20%;
margin-top:-2.5px
}.homestyler-popover-topLeft .homestyler-popover-caret, .homestyler-popover-topRight .homestyler-popover-caret{
top:auto;
bottom:-5px;
transform:rotate(180deg)
}.homestyler-popover-bottomRight .homestyler-popover-caret{
right:20%
}.homestyler-popover-bottomLeft .homestyler-popover-caret{
left:20%
}.homestyler-popover-bottomLeft .homestyler-popover-caret, .homestyler-popover-bottomRight .homestyler-popover-caret{
top:-5px
}.homestyler-popover-leftTop .homestyler-popover-caret{
top:20%
}.homestyler-popover-leftBottom .homestyler-popover-caret{
bottom:20%
}.homestyler-popover-leftBottom .homestyler-popover-caret, .homestyler-popover-leftTop .homestyler-popover-caret{
left:auto;
right:-7px;
transform:rotate(90deg)
}.homestyler-popover-rightTop .homestyler-popover-caret{
top:20%
}.homestyler-popover-rightBottom .homestyler-popover-caret{
bottom:20%
}.homestyler-popover-rightBottom .homestyler-popover-caret, .homestyler-popover-rightTop .homestyler-popover-caret{
right:auto;
left:-7px;
transform:rotate(-90deg)
}.remove-box-shadow{
box-shadow:none
}@keyframes homestylerPopoverDownIn{
0%{
    transform:scaleY(.8);
    transform-origin:100% 100%;opacity:0
}to{
transform:scaleY(1);
transform-origin:100% 100%;opacity:1
}}@keyframes homestylerPopoverUpIn{
0%{
    transform:scaleY(.8);
    transform-origin:0 0;opacity:0
}to{
transform:scaleY(1);
transform-origin:0 0;opacity:1
}}@keyframes homestylerPopoverUpOut{
0%{
    transform:scaleY(1);
    transform-origin:0 0;opacity:1
}to{
transform:scaleY(.8);
transform-origin:0 0;opacity:0
}}@keyframes homestylerPopoverDownOut{
0%{
    transform:scaleY(1);
    transform-origin:100% 100%;opacity:1
}to{
transform:scaleY(.8);
transform-origin:100% 100%;opacity:0
}}@keyframes homestylerPopoverLeftIn{
0%{
    transform:scaleX(.8);
    transform-origin:0 0;opacity:0
}to{
transform:scaleX(1);
transform-origin:0 0;opacity:1
}}@keyframes homestylerPopoverLeftOut{
0%{
    transform:scaleX(1);
    transform-origin:0 0;opacity:1
}to{
transform:scaleX(.8);
transform-origin:0 0;opacity:0
}}@keyframes homestylerPopoverRightIn{
0%{
    transform:scaleX(.8);
    transform-origin:100% 0;opacity:0
}to{
transform:scaleX(1);
transform-origin:100% 0;opacity:1
}}@keyframes homestylerPopoverRightOut{
0%{
    transform:scaleX(1);
    transform-origin:100% 0;opacity:1
}to{
transform:scaleX(.8);
transform-origin:100% 0;opacity:0
}}.homestyler-ui-components, .homestyler-ui-components *{
box-sizing:border-box
}.hs-iconfont-view{
cursor:pointer
}.hs-iconfont-view .hover-icon-bg{
line-height:0;text-align:center;display:table
}.hs-iconfont-view .hover-icon-bg .anticon{
display:table-cell;vertical-align:middle
}.hs-left-item{
cursor:pointer;position:relative;min-width:43px;display:flex;flex-direction:column;align-items:center;border-radius:8px;color:#fff
}.hs-left-item.disable, .hs-left-item.unusable{
cursor:not-allowed;opacity:.5
}.hs-left-item.disable .hs-left-item-hotkey-tip, .hs-left-item.disable .hs-left-item-label, .hs-left-item.unusable .hs-left-item-hotkey-tip, .hs-left-item.unusable .hs-left-item-label{
color:hsla(0, 0%, 100%, .7)
}.hs-left-item.disable:hover, .hs-left-item.unusable:hover{
background:rgba(25, 25, 30, 0)
}.hs-left-item:hover{
background:hsla(0, 0%, 100%, .1)
}.hs-left-item:hover .hs-left-item-icon{
color:#fff
}.hs-left-item .freeTrialItem{
border-radius:9px 2px 9px 2px;
width:max-content;
text-align:center;
font-weight:600;
box-sizing:initial!important;
padding:3px 7px;
color:#000;
background-image:linear-gradient(128deg, #fede9d, #ffdcae 33%, #81adff);
font-size:12px
}.hs-left-item .freeTrialItem, .hs-left-item .vipIcon{
cursor:pointer;
position:absolute;
top:-16px;
right:-8px
}.hs-left-item .vipIcon{
margin-left:4px;
width:23px;
height:18px
}.hs-left-item .hs-left-item-triangleBottomRight{
position:absolute;
left:50%;
width:0;
height:0;
margin-top:18px;
margin-left:10px;
border-bottom:4px solid #fff;
border-left:4px solid transparent
}.hs-left-item .hs-iconfont-view{
margin-left:4px
}.hs-left-item .hs-left-item-icon{
width:20px;
height:20px;
font-size:20px;
margin-top:2px;
max-width:none;
color:hsla(0, 0%, 100%, .86)
}.hs-left-item .hs-left-item-label{
height:12px;
font-size:12px;
font-weight:200;
color:#fff;
width:fit-content;
margin:3px 0;
transform:scale(.9);
white-space:nowrap
}.hs-left-item .hs-left-item-hotkey-tip{
height:12px;
font-size:12px;
font-weight:200;
color:#fff;
line-height:12px;
width:fit-content
}.hs-left-menu-item-wrap{
position:relative
}.hs-left-menu-item-wrap .hs-left-item-sub-menu{
position:absolute;
top:47px;
transform:translateX(-50%);
left:50%
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland-custom{
width:225px
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland-custom .hs-left-item{
float:left;
width:80px
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland{
height:auto;
display:block;
overflow:auto;
border-radius:8px;
background-color:rgba(0, 0, 0, .85);
padding:4px 0
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland:before{
content:" ";position:absolute;top:-9px;bottom:-9px;left:-9px;right:-9px;z-index:-1
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland .hs-left-item{
white-space:nowrap;padding:6px 16px;flex-direction:row;align-items:center;border-radius:0
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland .hs-left-item .hs-left-item-icon{
margin-right:6px;margin-top:0
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland .hs-left-item .hs-left-item-label{
display:inline;white-space:nowrap;margin:0;transform:scale(1)!important
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland .hs-left-item .small-font-size{
transform:scale(.9)
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland .hs-left-item .hs-left-item-hotkey-tip{
display:inline-block;
margin-left:14px;
white-space:nowrap
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-item-sub-mainland .hs-left-item .horzdivider{
margin-top:-6px;
margin-left:-12.5%;
width:125%;
border-top:1px solid rgba(150, 150, 155, .3)
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-sub-custom-view{
font-size:12px;
display:block;
background:rgba(0, 0, 0, .7);
border-radius:8px
}.hs-left-menu-item-wrap .hs-left-item-sub-menu .hs-left-sub-custom-view:before{
content:" ";position:absolute;top:-9px;bottom:-9px;left:-9px;right:-9px;z-index:-1
}.hs-left-menu-item-wrap .hs-left-multi-sub-menu{
display:flex
}.hs-left-menu-item-wrap .hs-left-multi-sub-menu .hs-left-item-sub-mainland{
border-radius:unset
}.hs-left-menu-item-wrap .hs-left-multi-sub-menu .hs-left-item-sub-mainland:first-child{
border-radius:8px 0 0 8px
}.hs-left-menu-item-wrap .hs-left-multi-sub-menu .hs-left-item-sub-mainland:last-child{
border-radius:0 8px 8px 0
}.hs-left-item-divider{
display:none
}.hs-left-item-divider, .hs-left-item-group-divider{
height:40px;border-left:1px solid rgba(150, 150, 155, .3)
}.hs-left-menu{
position:fixed;
z-index:1000
}.hs-left-menu .hs-left-item-wrapper{
border-radius:8px;
background-color:rgba(0, 0, 0, .85);
display:flex;
padding:3px 4px 3px 0
}.hs-left-menu .hs-left-item-wrapper .hs-left-menu-move-bar{
text-align:center;
cursor:move;
line-height:10px;
display:flex;
align-items:center
}.hs-left-menu .hs-left-item-wrapper .hs-left-menu-move-bar .hs-iconfont-view{
transform:rotate(90deg)
}.hs-left-menu .hs-left-item-wrapper .hs-left-menu-move-bar svg{
width:18px;
height:10px
}.hs-left-menu .hs-iconfont-view{
cursor:unset;
display:inline-table!important
}.hs-left-menu .hs-left-menu-mask{
background:rgba(0, 0, 0, .6);
border-radius:8px;
position:absolute;
z-index:1;
top:0;
right:0;
left:0;
bottom:0
}.hs-left-menu .hs-left-menu-mainland{
display:flex;
border-radius:8px
}.hs-left-menu .hs-left-menu-mainland.hs-left-menu-extend-mainland{
padding-right:20px
}.hs-left-menu .hs-left-menu-mainland>.left-menu-item-wrap{
position:relative
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-btn{
position:absolute;
right:0;
top:0;
bottom:0;
display:flex;
justify-self:center;
align-items:center;
color:#fff;
padding:0 5px;
border-top-right-radius:8px;
border-bottom-right-radius:8px
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-btn:before{
content:"";position:absolute;left:0;top:8px;bottom:8px;border-left:1px solid hsla(0, 0%, 100%, .1)
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-btn:hover{
background:hsla(0, 0%, 100%, .3)
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-btn .hs-left-item-triangleBottomRight{
position:relative!important;
left:0!important
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-items-wrapper{
position:absolute;
top:50px;
right:0;
background-color:rgba(0, 0, 0, .85);
border-radius:8px
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-items-wrapper:before{
content:" ";position:absolute;top:-15px;bottom:-20px;left:-9px;right:-9px;z-index:-1
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-items-wrapper .hs-left-menu-item-wrap .hs-left-item{
white-space:nowrap;padding:6px 12px;flex-direction:row;align-items:center;border-radius:0
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-items-wrapper .hs-left-menu-item-wrap .hs-left-item .hs-left-item-icon{
margin-right:6px;margin-top:0
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-items-wrapper .hs-left-menu-item-wrap .hs-left-item .hs-left-item-label{
display:inline;white-space:nowrap;margin:0
}.hs-left-menu .hs-left-menu-mainland .hs-left-menu-extend-items-wrapper .hs-left-menu-item-wrap .hs-left-item-sub-menu{
position:absolute;top:0;transform:translateX(2px);
left:100%
}', ""])
}
