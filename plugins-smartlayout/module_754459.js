/**
 * Module: module_754459
 * Original ID: 754459
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".fptoolbarv2 {
            \n position: fixed;
            \n z-index: 1001;
            \n top: 0px;
            \n width: 100%;
            \n display: flex;
            \n justify-content: center;
            \n pointer-events: none;
            \n
        }\n.fptoolbarv2 .tool-item-inner .toolitem {
        \n min-width: 156px;
        \n max-width: 290px;
        \n padding-right: 12px;
        \n
    }\n.fptoolbarv2 .tool-item-inner .toolitem .freeTrialItem {
    \n border-radius: 9px 2px 9px 2px;
    \n width: -moz-max-content;
    \n width: max-content;
    \n height: 18px;
    \n background-size: 100% 18px;
    \n text-align: center;
    \n line-height: 18px;
    \n font-weight: 600;
    \n box-sizing: content-box !important;
    \n cursor: pointer;
    \n margin-left: 4px;
    \n padding: 0 5px;
    \n background: url(https://img.alicdn.com/imgextra/i4/O1CN01cRCO4F1zeyZTq3Ojq_!!6000000006740-2-tps-156-36.png) center no-repeat;
    \n color: black;
    \n
}\n.fptoolbarv2 .tool-item-inner .toolitem .vipIcon {
\n margin-left: 4px;
\n width: 23px;
\n height: 18px;
\n cursor: pointer;
\n
}\n.fptoolbarv2 .toolbarcontainer {
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar {
\n position: relative;
\n border-radius: 0px 0px 10px 10px;
\n min-height: 36px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar {
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n color: #33353b;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar.active-toolbar {
\n display: inline-flex;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist {
\n display: inline-flex;
\n pointer-events: auto;
\n align-items: center;
\n justify-content: center;
\n border-radius: 0 0 10px 10px;
\n height: 44px;
\n background: rgba(255, 255, 255, 0.9);
\n border-width: 1px;
\n border-color: #f1f1f1;
\n border-style: solid;
\n border-top: none;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem:first-child {
\n margin-left: 6px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem:last-child {
\n margin-right: 6px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem {
\n height: 42px;
\n border-radius: 6px;
\n position: relative;
\n display: inline-flex;
\n align-items: center;
\n text-align: center;
\n flex-direction: column;
\n justify-content: center;
\n min-width: 44px;
\n box-sizing: border-box;
\n cursor: pointer;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem .tooltext, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem .tooltext {
\n display: none;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem .tooltext .hotkey, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem .tooltext .hotkey {
\n display: none;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem .tooltext-group, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem .tooltext-group {
\n display: grid !important;
\n grid-template-columns: 24px 100% 40px !important;
\n align-items: center !important;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem .toolicon .hover-image, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem .toolicon .hover-image {
\n display: none;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem.hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem.hover {
\n background: rgba(0, 0, 0, 0.04);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem.pressed > .tool-item-inner > .topLevelLabelActive, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem.pressed > .tool-item-inner > .topLevelLabelActive, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem.pressed > .topLevelLabelActive > span, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem.pressed > .topLevelLabelActive > span {
\n color: #396efe;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem.disabled, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem.disabled {
\n cursor: not-allowed;
\n opacity: 0.4;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem.disabled svg, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem.disabled svg {
\n cursor: not-allowed;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .toolitem-guide:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .toolitem-guide:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > div .group > .toolitem-guide:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > div .group > .toolitem-guide:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .toolitem-guide.hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .toolitem-guide.hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > div .group > .toolitem-guide.hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > div .group > .toolitem-guide.hover {
\n border-radius: unset;
\n background: rgba(0, 0, 0, 0.04);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .toolicon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .toolicon {
\n width: 20px;
\n height: 20px;
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n position: relative;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .toolicon .tool-icon-img-wrapper, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .toolicon .tool-icon-img-wrapper {
\n box-sizing: border-box;
\n line-height: 0;
\n width: 20px;
\n height: 20px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .toolicon .tool-icon-img-wrapper .tool-icon-img, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .toolicon .tool-icon-img-wrapper .tool-icon-img {
\n width: 20px;
\n height: 20px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .toolicon .notificationdot, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .toolicon .notificationdot {
\n width: 6px;
\n height: 6px;
\n background: #eb5d46;
\n position: absolute;
\n right: -6px;
\n top: 0px;
\n border-radius: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .topLevelLabel, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .topLevelLabel {
\n max-width: 144px;
\n white-space: nowrap;
\n overflow: hidden;
\n text-overflow: ellipsis;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .topLevelLabel .topLevelLabel-smart-text, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .topLevelLabel .topLevelLabel-smart-text {
\n max-width: 144px;
\n margin-top: 4px;
\n transform: scale(0.9);
\n color: #60646f;
\n display: inline-flex;
\n font-size: 12px;
\n white-space: nowrap;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner {
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n width: 100%;
\n position: relative;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus {
\n display: none;
\n flex-direction: column;
\n position: absolute;
\n background: rgba(0, 0, 0, 0);
\n top: 15px;
\n left: 0px;
\n max-height: 540px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus.dropmenusshow, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus.dropmenusshow {
\n display: inline-flex;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus.dropmenusshow .hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus.dropmenusshow .hover {
\n background: rgba(0, 0, 0, 0.04);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions {
\n border-radius: 8px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions.expandmenu, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions.expandmenu {
\n overflow: visible !important;
\n width: -moz-max-content;
\n width: max-content;
\n display: inline-flex;
\n flex-direction: column;
\n position: relative;
\n background-color: #ffffff;
\n font-size: 12px;
\n z-index: 1;
\n min-width: 130px;
\n color: #33353b;
\n line-height: 12px;
\n opacity: 1;
\n padding: 4px 0px;
\n margin-bottom: 4px;
\n max-height: 540px;
\n top: 31px;
\n box-shadow: 0px 5px 50px 0px rgba(0, 0, 0, 0.1);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem {
\n max-width: 290px;
\n height: 36px;
\n display: inline-flex;
\n align-items: center;
\n justify-content: flex-start;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem.disabled, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem.disabled {
\n cursor: default;
\n opacity: 0.4;
\n cursor: not-allowed;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext {
\n display: flex;
\n width: 100%;
\n align-items: center;
\n justify-content: space-between;
\n flex-direction: row;
\n padding-left: 12px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .textonly, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .textonly {
\n display: inline-flex;
\n text-align: left;
\n align-items: center;
\n flex: auto;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .textonly .label-icon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .textonly .label-icon {
\n font-size: 16px;
\n margin-left: 4px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .tool-info-icon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .tool-info-icon {
\n margin-left: 6px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .hotkey, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext .hotkey {
\n display: inline-flex;
\n margin-left: 8px;
\n color: #33353b;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext > img, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tooltext > img {
\n width: 12px;
\n height: 12px;
\n box-sizing: border-box;
\n display: inline-flex;
\n position: relative;
\n margin-right: 10px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .count-badge, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .count-badge {
\n background: #eb5d46;
\n border-radius: 50%;
\n height: 5px;
\n width: 5px;
\n color: #ffffff;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n box-sizing: border-box;
\n font-size: 12px;
\n min-width: 5px;
\n margin-top: -17px;
\n vertical-align: middle;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner {
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n width: 100%;
\n height: 100%;
\n position: relative;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus {
\n display: none;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.dropmenusshow, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.dropmenusshow {
\n display: inline-flex;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.dropmenusshow .hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.dropmenusshow .hover {
\n background: rgba(0, 0, 0, 0.04);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder {
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n position: absolute;
\n top: -4px;
\n left: 100%;
\n margin-left: 10px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu {
\n position: relative;
\n width: -moz-max-content;
\n width: max-content;
\n font-size: 12px;
\n z-index: 1;
\n box-sizing: content-box !important;
\n min-width: 130px;
\n color: #33353b;
\n line-height: 12px;
\n border-radius: 8px;
\n opacity: 1;
\n padding: 4px 0px;
\n max-height: 540px;
\n left: 6px;
\n background: #ffffff;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem {
\n display: flex;
\n align-items: center;
\n justify-content: flex-start;
\n height: 36px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:active, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:active, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:focus, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:focus, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:visited, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:visited, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:focus-within, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:focus-within, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:focus-visible, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:focus-visible {
\n color: #396efe;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:first-child, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:first-child {
\n border-top-left-radius: 3px;
\n border-top-right-radius: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:last-child, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder .expandmenu .toolitem:last-child {
\n border-bottom-left-radius: 3px;
\n border-bottom-right-radius: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu {
\n max-height: 410px;
\n overflow-y: scroll !important;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu::-webkit-scrollbar-thumb, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu::-webkit-scrollbar-thumb {
\n border-radius: 4px;
\n background-color: #DCDCE1;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu::-webkit-scrollbar, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu::-webkit-scrollbar {
\n width: 4px;
\n height: 5px;
\n border-radius: 4px;
\n padding-left: 1px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu::-webkit-scrollbar-track, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.thirdLevelFolder .expandmenu::-webkit-scrollbar-track {
\n border-radius: 20px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner .two-level-folder-content-container, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner .two-level-folder-content-container {
\n width: 100%;
\n display: inline-flex;
\n align-items: center;
\n justify-content: space-between;
\n box-sizing: border-box;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner .two-level-folder-content-container .textonly, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner .two-level-folder-content-container .textonly {
\n margin-right: 18px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner .two-level-folder-content-container .moremenu, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner .two-level-folder-content-container .moremenu {
\n position: absolute;
\n float: right;
\n right: 0;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox {
\n display: inline-flex;
\n align-items: center;
\n justify-content: flex-start;
\n width: 100%;
\n position: relative;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox .homestyler-ui-components.homestyler-smart-text, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox .homestyler-ui-components.homestyler-smart-text {
\n text-align: left;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div {
\n display: inline-flex;
\n align-items: center;
\n justify-content: flex-start;
\n width: 100%;
\n padding-left: 14px;
\n box-sizing: border-box;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input {
\n width: 12px;
\n height: 12px;
\n border-radius: 2px;
\n border: 1px solid #a9a7a5;
\n box-sizing: border-box;
\n display: inline-flex;
\n position: relative;
\n margin-right: 10px;
\n flex: none;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked {
\n background-color: #396efe;
\n border-color: #396efe;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input .checkbox_input_inner, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input .checkbox_input_inner {
\n display: inline-block;
\n position: relative;
\n box-sizing: border-box;
\n background-color: #fff;
\n z-index: 1;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input .checkbox_input_inner::after, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input .checkbox_input_inner::after {
\n box-sizing: border-box;
\n content: '';
\n border: 2px solid #fff;
\n border-left: 0;
\n border-top: 0;
\n height: 8px;
\n position: absolute;
\n transform: rotate(45deg);
\n width: 4px;
\n margin-left: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked_half, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked_half {
\n background-color: #396efe;
\n border-color: #396efe;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked_half .checkbox_input_inner, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked_half .checkbox_input_inner {
\n display: inline-block;
\n position: relative;
\n box-sizing: border-box;
\n background-color: #fff;
\n z-index: 1;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked_half .checkbox_input_inner::after, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .checkbox_input.checkbox_input_isChecked_half .checkbox_input_inner::after {
\n box-sizing: border-box;
\n content: '';
\n border: 1px solid #fff;
\n border-color: rgba(255, 255, 255, 0.5);
\n background-color: #5468ff;
\n border-radius: 1px;
\n width: 10px;
\n height: 10px;
\n position: absolute;
\n transform: none;\n margin: 0;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .hiddenCheckboxIcon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .hiddenCheckboxIcon {
\n opacity: 0;\n margin: 0px;\n position: absolute;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .hotkey, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .checkbox > div .hotkey {
\n display: inline-flex;\n align-self: flex-end;\n justify-self: flex-end;\n position: absolute;\n right: 11px;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio {
\n display: inline-flex;\n align-items: center;\n justify-content: flex-start;\n width: 100%;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div {
\n display: inline-flex;\n align-items: center;\n justify-content: flex-start;\n width: 100%;\n position: relative;\n padding-left: 14px;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input {
\n width: 14px;\n height: 14px;\n border-radius: 14px;\n border: 1px solid #a9a7a5;\n box-sizing: border-box;\n display: inline-block;\n position: relative;\n margin-right: 10px;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input.radio_input_isChecked, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input.radio_input_isChecked {
\n background-color: #396efe;\n border-color: #396efe;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input.radio_input_isChecked .radio_input_inner, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input.radio_input_isChecked .radio_input_inner {
\n width: 4px;\n height: 4px;\n border-radius: 4px;\n opacity: 0;\n display: inline-block;\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input::after, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .radio_input::after {
\n width: 4px;\n height: 4px;\n border-radius: 4px;\n background-color: #ffffff;\n content: '';\n position: absolute;\n top: 50%;\n left: 50%;\n transform: translate(-50%, -50%) scale(1);
\n transition: transform 0.15s cubic-bezier(0.71, -0.46, 0.88, 0.6);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .hiddenCheckboxIcon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .hiddenCheckboxIcon {
\n opacity: 0;
\n outline: none;
\n z-index: -1;
\n position: absolute;
\n margin: 0px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .hotkey, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .radio > div .hotkey {
\n display: inline-flex;
\n align-self: flex-end;
\n justify-self: flex-end;
\n position: absolute;
\n right: 11px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions .bottomline, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus > .moreoptions .bottomline {
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n border-style: solid;
\n border-top: 1px solid #eaecf1;
\n margin: 0 12px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus .toolitem:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus .toolitem:hover {
\n background: #f5f5f5;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus .toolitem.disabled, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus .toolitem.disabled {
\n opacity: 0.4;
\n cursor: not-allowed;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus .toolitem.disabled:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus .toolitem.disabled:hover {
\n background: unset;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus .toolitem:first-child, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus .toolitem:first-child {
\n border-top-left-radius: 3px;
\n border-top-right-radius: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus .toolitem:last-child, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .dropmenus .toolitem:last-child {
\n border-bottom-left-radius: 3px;
\n border-bottom-right-radius: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .toolicon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .toolicon {
\n width: 20px;
\n height: 20px;
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n position: relative;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .toolicon .notificationdot, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .toolicon .notificationdot {
\n width: 6px;
\n height: 6px;
\n background: #eb5d46;
\n position: absolute;
\n right: -6px;
\n top: 0px;
\n border-radius: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .toolicon .triangleBottomRight, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .toolicon .triangleBottomRight {
\n position: absolute;
\n top: 16px;
\n float: right;
\n right: -5px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .toolicon .warningIcon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .toolicon .warningIcon {
\n position: absolute;
\n top: -5px;
\n float: right;
\n right: -10px;
\n transform: rotate(180deg);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner .topLevelLabel, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner .topLevelLabel {
\n max-width: 144px;
\n margin-top: 4px;
\n font-size: 12px;
\n transform: scale(0.9);
\n color: #60646f;
\n white-space: nowrap;
\n overflow: hidden;
\n text-overflow: ellipsis;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner .topLevelLabel .topLevelLabel-smart-text, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner .topLevelLabel .topLevelLabel-smart-text {
\n max-width: 144px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner .new-badge, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner .new-badge {
\n background: #EB5D46;
\n border-radius: 9px 9px 9px 3px;
\n background-color: #EB5D46;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n font-size: 12px;
\n color: #fff;
\n padding: 1px 4px;
\n margin-right: 12px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .count-badge, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner > .count-badge {
\n background: #eb5d46;
\n border-radius: 50%;
\n height: 5px;
\n width: 5px;
\n color: #ffffff;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n box-sizing: border-box;
\n font-size: 12px;
\n position: absolute;
\n left: 50%;
\n transform: translate(10px, 0);
\n top: 0px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner .new-icon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner .new-icon {
\n position: absolute;
\n top: -5px;
\n right: -10px;
\n width: 30px;
\n height: 12px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner .new-icon img, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > div .group > .toolitem > .tool-item-inner .new-icon img {
\n width: 30px;
\n height: 12px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist .rightline {
\n border-right: 1px solid rgba(0, 0, 0, 0.2);
\n position: relative;
\n display: inline-flex;
\n height: 20px;
\n margin-left: 8px;
\n margin-right: 8px;
\n transform: scaleX(0.5);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env {
\n text-align: center;
\n height: 44px;
\n position: relative;
\n background: unset;
\n border-bottom: unset;
\n border-left: unset;
\n border-right: unset;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline .rightline, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env .rightline {
\n margin-left: 6px;
\n margin-right: 6px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > div > .group, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > div > .group {
\n border: 1px solid #f1f1f1;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem {
\n height: 30px;
\n min-width: 70px;
\n max-width: 180px;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: row;
\n cursor: pointer;
\n box-sizing: border-box;
\n padding: 0 4px;
\n border-radius: 15px;
\n margin-top: -2px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .dropmenus, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .dropmenus {
\n top: 4px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .toolbar-folder-arrow, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .toolbar-folder-arrow {
\n position: relative;
\n top: 13px;
\n right: 8px;
\n display: inline;
\n border: 4px solid transparent;
\n border-top-color: #3c3838;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem.hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem.hover {
\n background: rgba(0, 0, 0, 0.04);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem.pressed .topLevelLabelActive > span, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem.pressed .topLevelLabelActive > span {
\n color: #396efe;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem.disabled, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem.disabled {
\n cursor: not-allowed;
\n opacity: 0.4;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .topLevelLabel .topLevelLabel-smart-text, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .topLevelLabel .topLevelLabel-smart-text {
\n max-width: 144px;
\n margin-top: unset;
\n padding: 0 0 0 6px;
\n font-size: 12px;
\n transform: scale(0.9);
\n color: #60646f;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .tool-item-inner, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .tool-item-inner {
\n position: relative;
\n flex-direction: row;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .tool-item-inner .topLevelLabel, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .tool-item-inner .topLevelLabel {
\n transform: scale(0.9);
\n color: #60646f;
\n margin-top: 0;
\n padding: 0 0 0 6px;
\n font-size: 12px;
\n top: 0px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .tool-item-inner .topLevelLabel .topLevelLabel-smart-text, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .tool-item-inner .topLevelLabel .topLevelLabel-smart-text {
\n max-width: 144px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .tool-item-inner .topLevelLabel .topLevelLabel-smart-text-white, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .tool-item-inner .topLevelLabel .topLevelLabel-smart-text-white {
\n max-width: 144px;
\n color: #fff !important;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .tool-item-inner .toolbar-folder-arrow, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .tool-item-inner .toolbar-folder-arrow {
\n top: 16px;
\n left: 15px;
\n position: absolute;
\n right: unset;
\n transform: rotate(-45deg);
\n border-width: 3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .tool-item-inner .count-badge-folder, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .tool-item-inner .count-badge-folder {
\n position: static;
\n top: 0;
\n left: 0;
\n vertical-align: middle;
\n margin-top: -17px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline > .toolitem .customizedModel-text .moremenu, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env > .toolitem .customizedModel-text .moremenu {
\n position: absolute;
\n float: right;
\n right: 0;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline li.toolitem-lineone-hiddenIcon, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env li.toolitem-lineone-hiddenIcon {
\n min-width: 23px;
\n padding-left: 0px;
\n margin-right: 18px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline li.toolitem-lineone-hiddenIcon .toolbar-folder-arrow, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.toolbar-in-sub-env li.toolitem-lineone-hiddenIcon .toolbar-folder-arrow {
\n left: 36px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-firstline .toolitem .toolicon {
\n display: none;
\n height: 0px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline {
\n position: relative;
\n top: 6px;
\n background: unset;
\n backdrop-filter: unset;
\n height: 100%;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div {
\n border-radius: 8px;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: row;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group {
\n display: inline-flex;
\n margin-right: 6px;
\n border-radius: 8px;
\n height: 44px;
\n align-items: center;
\n justify-content: center;
\n background: rgba(255, 255, 255, 0.9);
\n border: 1px solid #f1f1f1;
\n padding: 0 6px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group > .toolitem {
\n height: 42px;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n cursor: pointer;
\n min-width: 44px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group > .toolitem:hover, \n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group > .toolitem.hover {
\n background: rgba(0, 0, 0, 0.04);
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group > .toolitem.pressed .topLevelLabelActive > span {
\n color: #396efe;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group > .toolitem .tool-item-inner {
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group > .toolitem .tool-item-inner .toolicon {
\n width: 20px;
\n height: 20px;
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n position: relative;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group > .toolitem .topLevelLabel .topLevelLabel-smart-text {
\n max-width: 144px;
\n transform: scale(0.9);
\n color: #60646f;
\n font-size: 12px;
\n white-space: nowrap;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist.tool-list-secline > div .group .rightline {
\n margin-top: 3px;
\n height: 24px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist .toolitem-bgimg {
\n padding: 0px 0px 0px 4px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist .toolitem-bgimg .topLevelLabel {
\n color: #fff !important;
\n position: relative;
\n top: -3px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist .toolitem-bgimg .tool-item-inner:hover::before {
\n content: '';\n position: absolute;\n top: 0;\n left: 0;\n right: 0;\n bottom: 0;\n background: rgba(0, 0, 0, 0.4);
\n z-index: 0;
\n border-radius: 6px;
\n
}\n.fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist .toolitem-bgimg .topLevelLabel-smart-text {
\n font-weight: 600;
\n
}\n.toolbar-tooltip-title .hs-popover-context {
\n border-radius: 4px;
\n background-color: rgba(0, 0, 0, 0.8);
\n color: #fff;
\n
}\n.toolbar-tooltip-title .hs-popover-caret {
\n border-bottom: 5px solid rgba(0, 0, 0, 0.8);
\n
}\n.popover {
\n border-radius: 4px !important;
\n
}\n.popover .arrow {
\n border-width: 5px !important;
\n
}\n.popover .popover-content {
\n padding: 4px 8px !important;
\n
}\n.fptoolbarv2 .nobottomline {
\n border-bottom: 0px none !important;
\n
}\n.fptoolbarv2 .norightline {
\n border-right: 0px none !important;
\n
}\n.fptoolbarv2 ul.moreoptions.upload_data_options.expandmenu {
\n display: none;
\n
}\n.overlayforaboutus {
\n background: none repeat scroll 0 0 #000;\n height: 100%;\n left: 0;\n filter: alpha(opacity=30);
\n -moz-opacity: 0.3;
\n -khtml-opacity: 0.3;
\n opacity: 0.3;
\n position: fixed;
\n width: 100%;
\n z-index: 110;
\n
}\n.aboutusMain {
\n position: absolute;
\n z-index: 1100;
\n border: 1px solid #e3e3e3;
\n width: 380px;
\n height: 200px;
\n top: 18%;
\n left: 50%;
\n margin: -100px 0px 0px -150px;
\n background-color: #f7f7f7;
\n text-align: center;
\n
}\n.aboutusMain .MsgBoxHeader {
\n position: relative;
\n top: 0px;
\n height: 60px;
\n overflow: hidden;
\n line-height: 60px;
\n border-bottom: 2px solid #e3e3e3;
\n text-align: center;
\n background-color: #fff;
\n
}\n.aboutusMain .MsgBoxHeader h2.title {
\n font-size: 20px;
\n color: #333;
\n float: left;
\n font-weight: normal;
\n line-height: 60px;
\n text-align: center;
\n width: 100%;
\n
}\n.aboutusMain .MsgBoxHeader span.closebtn {
\n border-left: 1px solid #cfcfcf;
\n line-height: 30px;
\n position: absolute;
\n top: 16px;
\n font-weight: normal;
\n right: 0px;
\n
}\n.aboutusMain .MsgBoxHeader span.closebtn a {
\n color: #666;
\n font-size: 16px;
\n text-decoration: none;
\n padding: 20px;
\n
}\n.aboutusMain .MsgBoxHeader span.closebtn a:hover {
\n color: #333 !important;
\n
}\n.aboutusMain .MsgBoxContent {
\n color: #a7a7a7;
\n font-size: 15px;
\n text-align: center;
\n
}\n.aboutusMain .MsgBoxContent div {
\n display: inline-block;
\n text-align: left;
\n line-height: 25px;
\n color: #333;
\n margin: 30px;
\n word-break: break-word;
\n
}\n.aboutusMain .blackfont15 {
\n font-size: 15px;
\n
}\n.aboutusMain .blackfont13 {
\n font-size: 13px;
\n
}\n.aboutusMain .MsgBoxBtns a, \n.aboutusMain .MsgBoxBtns a:hover {
\n color: #fff;
\n text-decoration: none;
\n
}\n.global-en .fptoolbarv2 .topLevelLabelActive {
\n font-weight: 300;
\n
}\n.global-en .fptoolbarv2 .tool-list-secline .toolitem {
\n min-width: unset;
\n
}\n.global-en .fptoolbarv2 .customized_view_options ul.moreoptions.expandmenu {
\n width: 200px;
\n
}\n.global-en .fptoolbarv2 .toolBar_export_floorplan ul.moreoptions.expandmenu {
\n width: 200px;
\n
}\n.global-en .fptoolbarv2 .toolbarcontainer #floorplannerToolbar .toolbar .toollist > .toolitem > .tool-item-inner > .dropmenus > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder > .moreoptions > .toolitem .tool-item-inner > .dropmenus.twolevelfolder {
\n left: 190px;
\n
}\n.toolbar-checkbox-input {
\n position: relative;
\n width: 12px;
\n height: 12px;
\n margin-left: 2px !important;
\n margin-top: 0px !important;
\n
}\n.toolbar-checkbox-halfcheck::after {
\n position: absolute;
\n top: 6px;
\n left: 6px;
\n width: 9px;
\n height: 9px;
\n border: 1px solid #fff;
\n background-color: #5468ff;
\n border-radius: 1px;
\n transform: translate(-50%, -50%) scale(1);
\n opacity: 1;
\n content: \" \";
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-item-inner-tooltip {
\n background: #396EFE;
\n padding: 0;
\n border-radius: 8px;
\n width: -moz-max-content;
\n width: max-content;
\n margin-top: 10px;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-item-inner-tooltip .tool-tip-area {
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n height: 30px;
\n font-size: 14px;
\n padding: 1.1px 0;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-item-inner-tooltip .tool-tip-area .tool-tip-title {
\n color: #FFFFFF;
\n margin-right: 10px;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-item-inner-tooltip .homestyler-popover-caret {
\n border-bottom-color: #396EFE;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-bar-guide-tooltip {
\n display: block;
\n background: #396EFE;
\n padding: -5;
\n border-radius: 8px;
\n width: 260px;
\n margin-top: 3px;
\n top: 40px;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-bar-guide-tooltip .homestyler-popover-caret {
\n border-bottom-color: #396EFE;
\n right: -7px;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-bar-guide-tooltip .tool-tip-area {
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n height: 30px;
\n font-size: 14px;
\n padding: 1.1px 0;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-bar-guide-tooltip .tool-tip-area .tool-tip-title-wrapper {
\n display: flex;
\n flex-direction: column;
\n
}\n.homestyler-ui-components.homestyler-popover-item.tool-bar-guide-tooltip .tool-tip-area .tool-tip-title-wrapper .tool-tip-title {
\n color: #FFFFFF;
\n margin-right: 10px;
\n font-weight: bold;
\n
}\n.info-tooltip-popover .hs-popover-context {
\n background: rgba(0, 0, 0, 0.9);
\n
}\n.info-tooltip-popover .hs-popover-caret {
\n border-bottom: 5px solid rgba(0, 0, 0, 0.8);
\n
}\n.info-tooltip-popover .tool-info-icon-text {
\n font-size: 12px;
\n margin-top: 8px;
\n font-family: PingFangSC-Light !important;
\n color: #FFFFFF;
\n
}\n", ""])
}
