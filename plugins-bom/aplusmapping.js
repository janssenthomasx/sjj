/**
 * Module: AplusMapping
 * Original ID: 509890
 * Exports: AplusMapping
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AplusMapping = void 0;
t.AplusMapping = {

    catalog_add_roof_opening_event: {

        id: "eAddRoofOpening",
        params: ["openingType",
            "contentType"]
    },
catalog_hover_commission_tag: {

    id: "eHoverCommissionTag"
},
catalog_click_more_commission_button: {

    id: "eClickMoreCommissionButton"
},
catalog_open_model_column_event: {

    id: "eOpenModelColumn",
    params: ["sColumnNo"]
},
catalog_open_campaign_column_event: {

    id: "eOpenCampaignColumn"
},
catalog_catalog_drag_model_event: {

    id: "eModelUse",
    params: ["GUID",
        "modelName"]
},
catalog_catalog_use_searched_model_event: {

    id: "eUseSearchedModel",
    params: ["GUID"]
},
catalog_catalog_hotkey_search_event: {

    id: "eHotkeySearch"
},
catalog_image_search_event: {

    id: "eImageSearch",
    params: ["sCategory"]
},
catalog_image_search_reframe_event: {

    id: "eReframe"
},
catalog_image_search_sort_event: {

    id: "eSortByInImageSearch",
    params: ["sCategory",
        "sValue"]
},
catalog_image_search_model_request_event: {

    id: "eApplyForNewInImageSearch"
},
catalog_model_apply_entry: {

    id: "eModelApply"
},
catalog_model_satisfaction_survey: {

    id: "eModelSatisfactionResearch"
},
catalog_ai_result_event: {

    id: "eAIResultClick",
    params: ["category"]
},
catalog_ai_modeler_list_event: {

    id: "eAIModelerListClick"
},
catalog_ai_modeler_close_event: {

    id: "eAIModelerCloseClick"
},
catalog_ai_modeler_tutorial_event: {

    id: "eAIModelerTutorialClick"
},
catalog_ai_material_list_event: {

    id: "eAIMaterialListClick"
},
catalog_ai_material_close_event: {

    id: "eAIMaterialCloseClick"
},
catalog_ai_material_tutorial_event: {

    id: "eAIMaterialTutorialClick"
},
catalog_ai_material_generate_clk_event: {

    id: "eAIMaterialGenerateClick"
},
catalog_ai_material_buy_credit_clk_event: {

    id: "eAIBuyCreditClick"
},
catalog_ai_material_lack_of_credits_clk_event: {

    id: "eAILackOfCreditsClick"
},
catalog_ai_material_upload_image_success_event: {

    id: "eAIMaterialUploadImageSuccess"
},
catalog_ai_material_upload_image_fail_event: {

    id: "eAIMaterialUploadImageFail"
},
catalog_ai_material_img_upload_clk_event: {

    id: "eAIMaterialImgUploadClick"
},
catalog_ai_moodboard_list_event: {

    id: "eAIMoodboardListClick"
},
catalog_ai_moodboard_close_event: {

    id: "eAIMoodboardCloseClick"
},
catalog_ai_moodboard_tutorial_event: {

    id: "eAIMoodboardTutorialClick"
},
catalog_ai_moodboard_refresh_event: {

    id: "eAIMoodboardRefreshClick"
},
catalog_ai_moodboard_viewer_event: {

    id: "eAIMoodboardViewerClick"
},
catalog_ai_moodboard_viewer_close_event: {

    id: "eAIMoodboardViewerCloseClick"
},
catalog_ai_moodboard_apply_event: {

    id: "eAIMoodboardApplyClick"
},
toolbar_group_contextmenu_group_title_event: {

    id: "eAssemble"
},
rightmenu_group_contextmenu_group_title_event: {

    id: "eAssemble"
},
toolbar_group_contextmenu_ungroup_title_event: {

    id: "eDAssemble"
},
rightmenu_group_contextmenu_ungroup_title_event: {

    id: "eDAssemble"
},
toolbar_toolBar_edit_duplicate_event: {

    id: "eDuplicate"
},
toolbar_toolBar_export_bom_event: {

    id: "eCommonBOM"
},
toolbar_toolBar_export_render_event: {

    id: "eCommonExportRender"
},
toolbar_toolBar_export_bom_fp_event: {

    id: "eCommonBOM2"
},
rightmenu_toolBar_edit_duplicate_event: {

    id: "eDuplicate"
},
toolbar_content_contextmenu_flip_event: {

    id: "eFlip"
},
toolbar_ai_modeler_event: {

    id: "eAIModelerClick",
    params: ["location"]
},
toolbar_ai_moodboard_event: {

    id: "eAIMoodboardClick",
    params: ["location"]
},
toolbar_ai_material_event: {

    id: "eAIMaterialClick",
    params: ["location"]
},
toolbar_floorplan_copy_event: {

    id: "eFloorplanCopy"
},
rightmenu_content_contextmenu_flip_event: {

    id: "eFlip"
},
rightmenu_rightMenu_arcWall_event: {

    id: "eArcWall",
    params: ["designID"]
},
catalog_leftPanel_searchBtn_search_event: {

    id: "eSearch",
    params: ["searchStr"]
},
catalog_high_quality_model_library: {

    id: "eViewEditorPicks"
},
catalog_high_commission_model_library: {

    id: "eViewCommissionModels"
},
catalog_catalog_share_diy_model_event: {

    id: "eShareDIYModel",
    params: ["GUID"]
},
catalog_catalog_view_model_collocation_event: {

    id: "eViewModelCollocation"
},
rightmenu_contextmenu_material_replace_event: {

    id: "eReplaceModelTexture"
},
pageheader_searchBtn_search_help_event: {

    id: "eSearchHelp",
    params: ["searchStr"]
},
pageheader_notice_icon_clk_event: {

    id: "eNoticeIconClk"
},
pageheader_notice_inboxbubble_expose_event: {

    id: "inboxbubble_expose",
    params: ["source_page"]
},
pageheader_notice_inboxbubble_click_event: {

    id: "inboxBubble_click",
    params: ["source_page"]
},
pageheader_notice_inboxbubble_close_event: {

    id: "inboxBubble_close",
    params: ["source_page"]
},
pageheader_profile_menu_upgrade_click_event: {

    id: "eProfileMenuUpgrade"
},
pageheader_profile_menu_switch_workbench_event: {

    id: "switch_to_team"
},
pageheader_profile_menu_design_service_event: {

    id: "profile_menu_design_service"
},
pageheader_profile_menu_switch_personal_event: {

    id: "return_to_individual"
},
pageheader_logo_workbench_event: {

    id: "eLogoBacktoWorkbench",
    params: ["env"]
},
pageheader_usersetting_switch_language: {

    id: "usersetting_switch_language"
},
pageheader_more_benefits_event: {

    id: "eBenefitsMoreDetail",
    params: ["sourcePage"]
},
newuserguide_end_guide_view_rendered_image_event: {

    id: "eEndNewUserGuideAndStay",
    params: ["userID"]
},
softcloth_leftmenu_click_event: {

    id: "eSimulationClothClickButton",
    params: ["ModelID"]
},
softcloth_dbClick_event: {

    id: "eSimulationClothDoubleClick",
    params: ["ModelID"]
},
softcloth_cloth_drop_button_event: {

    id: "eSimulationClothDropButton",
    params: ["model_id"]
},
softcloth_curtain_blow_button_event: {

    id: "eSimulationCurtainBlowButton",
    params: ["model_id",
        "wind_speed"]
},
multilayer_add_floor_event: {

    id: "eAddNewFloor",
    params: ["sUID",
        "sDesignID"]
},
multilayer_add_basement_layer_event: {

    id: "eAddNewBasement",
    params: ["sUID",
        "sDesignID"]
},
multilayer_edit_floor_event: {

    id: "eEditFloor"
},
multilayer_clear_walls_event: {

    id: "eDeleteAllWalls"
},
multilayer_show_all_floors_event: {

    id: "eShowAllFloors",
    params: ["sON"]
},
multilayer_add_vertex_event: {

    id: "eAddVertex"
},
multilayer_3d_multilayer_freetrial_click: {

    id: "3d_multilayer_freetrial_click"
},
multilayer_3d_multilayer_popup_click: {

    id: "3d_multilayer_popup_click"
},
multilayer_3d_multilayer_membership_label_click: {

    id: "3d_multilayer_membership_label_click"
},
multilayer_3d_multilayer_import_multilayer_upload_click: {

    id: "3d_multilayer_import_multilayer_upload_click"
},
multilayer_3d_multilayer_import_multilayer_upgrade_click: {

    id: "3d_multilayer_import_multilayer_upgrade_click"
},
newuserguide_end_guide_start_new_design_event: {

    id: "eEndNewUserGuideAndNew",
    params: ["userID"]
},
newuserguide_start_new_user_guide_event: {

    id: "eStartNewUserGuide",
    params: ["userID"]
},
newuserguide_action_new_user_guide_event: {

    id: "eActionNewUserGuide",
    params: ["number",
        "step",
        "trackPoint"]
},
newuserguide_close_new_user_guide_event: {

    id: "eCloseNewUserGuide"
},
newuserguide_skip_all_new_user_guide_event: {

    id: "eSkipAllNewUserGuide",
    params: ["number",
        "step"]
},
newuserguide_finish_new_user_guide_event: {

    id: "eFinishNewUserGuide"
},
newuserguide_action_new_user_guide_tip_event: {

    id: "eActionNewUserGuideTip",
    params: ["step"]
},
newuserguide_skip_all_new_user_guide_tip_event: {

    id: "eSkipAllNewUserGuideTip",
    params: ["step"]
},
newuserguide_finish_new_user_guide_tip_event: {

    id: "eFinishNewUserGuideTip"
},
newuserguide_learn_more_new_user_guide_tip_event: {

    id: "eLearnMoreNewUserGuideTip",
    params: ["step"]
},
newuserguide_end_new_user_guide_event: {

    id: "eCloseTutorial",
    params: ["userID"]
},
newuserguide_new_user_guide_finish_to_design_event: {

    id: "eNewUserGuideFinishToDesign"
},
newuserguide_new_user_guide_finish_to_learn_page_event: {

    id: "eNewUserGuideFinishToLearnPage"
},
newuserguide_new_user_guide_finish_to_youtube_event: {

    id: "eNewUserGuideFinishToYoutube"
},
newuserguide_special_design_1_for_user_event: {

    id: "eOpenCaseStudy1"
},
newuserguide_special_design_2_for_user_event: {

    id: "eOpenCaseStudy2"
},
newuserguide_walkthrough_open_new_tab_click_event: {

    id: "eWalkthroughClick",
    params: ["sURL"]
},
newuserguide_open_help_center_event: {

    id: "eOpenHelpCenterFrTutorial"
},
newuserguide_open_videos_event: {

    id: "eOpenVideosFrTutorial"
},
newuserguide_start_cw_event: {

    id: "eStartCWUserGuide",
    params: ["userID"]
},
newuserguide_exit_cw_event: {

    id: "eExitCWUserGuide",
    params: ["userID",
        "step"]
},
newuserguide_smartdes_cw_event: {

    id: "eSmartDesignInCWUserGuide",
    params: ["userID",
        "failedStepNum"]
},
newuserguide_finish_cw_event: {

    id: "eFinishCWUserGuide",
    params: ["userID"]
},
pageheader_newguide_restart_cw_event: {

    id: "eRestartCWNewUserGuide",
    params: ["userID"]
},
pageheader_newguide_restart_new_user_guide_event: {

    id: "eRestartNewUserguide",
    params: ["userID"]
},
catalog_filter_by_color_event: {

    id: "eFilterByColor",
    params: ["modelType"]
},
catalog_catalog_filter_event: {

    id: "eCatalogFilter",
    params: ["filterItem",
        "filterGroup",
        "CategoryName",
        "searchStr",
        "searchContext"]
},
catalog_filter_by_quantity_event: {

    id: "eSortbyQuantity",
    params: ["sCategory",
        "sKeyword"]
},
catalog_filter_by_newest_arrival_event: {

    id: "eSortbyNewestArrival",
    params: ["sCategory",
        "sKeyword"]
},
catalog_filter_by_popularity_event: {

    id: "eSortbyPopularity",
    params: ["sCategory",
        "sKeyword"]
},
catalog_filter_by_commission_event: {

    id: "eSortbyCommission",
    params: ["sCategory",
        "sKeyword"]
},
catalog_filter_by_price_range_event: {

    id: "eSearchPriceRange",
    params: ["sCategory",
        "sKeyword"]
},
catalog_check_merchant_ranking_event: {

    id: "eCheckMerchantRanking",
    params: ["merchant_no"]
},
catalog_benefits_event: {

    id: "eCatalogBenefitsAction",
    params: ["from",
        "area"]
},
autostyler_apply_styler_template_event: {

    id: "eApplySampleRoom",
    params: ["sampleRoomID"]
},
autostyler_migrate_room_event: {

    id: "eMigrateRoom",
    params: ["sRoomType",
        "sType"]
},
autostyler_migrate_room_success_event: {

    id: "eMigrateRoomSuccess"
},
autostyler_migrate_room_fail_event: {

    id: "eMigrateRoomErr",
    params: ["errCode"]
},
autostyler_help_design_event: {

    id: "eHelpDesign",
    params: ["sRoomStyle",
        "sRoomType",
        "nIndex"]
},
autostyler_help_design_restore_event: {

    id: "eHelpdesignRestore"
},
autostyler_migrate_room_restore_event: {

    id: "eMigrateroomRestore"
},
autostyler_my_click: {

    id: "eAutostyleMyClick",
    params: ["memberId"]
},
autostyler_my_lib_create: {

    id: "eAutostylerMyCreate"
},
autostyler_my_lib_apply_all: {

    id: "eAutostylerMyApplyAll",
    params: ["origin"]
},
autostyler_my_lib_apply_furniture: {

    id: "eAutostylerMyApplyFurniture",
    params: ["origin"]
},
autostyler_my_lib_apply_furnishing: {

    id: "eAutostylerMyApplyFurnishing",
    params: ["origin"]
},
autostyler_show_carousel_panel: {

    id: "eAutostylerShowCarouselPanel"
},
catalog_plugin_favoritelist_add_event: {

    id: "eAddFav",
    params: ["GUID"]
},
rightmenu_mixpaint_replace_material_event: {

    id: "eReplaceTexture",
    params: ["IF_env",
        "viewType"]
},
rightmenu_plugin_walldecoration_advanced_event: {

    id: "eSurfacePlanning",
    params: ["entrance",
        "IF_env",
        "viewType"]
},
leftmenu_plugin_hard_decoration_face_group_event: {

    id: "eHardDecorationGroupFace",
    params: ["mode",
        "viewMode"]
},
leftmenu_plugin_mixpaint_face_group_event: {

    id: "eMixpaintGroupFace",
    params: ["mode"]
},
leftmenu_plugin_mixpaint_face_ungroup_event: {

    id: "eMixpaintUnGroupFace"
},
leftmenu_plugin_mixpaint_auto_face_group_env_entry: {

    id: "eMixpaintEnvAutoGroupFace",
    params: ["mode"]
},
leftmenu_rooms_copy_event: {

    id: "eRoomsCopy"
},
propertybar_plugin_high_wall_division_event: {

    id: "eMixpaint",
    params: ["IF_env"]
},
propertybar_switch_single_room_mode_event: {

    id: "eSwitchSingleRoomMode"
},
propertybar_add_basement_floor_event: {

    id: "eAddBFloor"
},
propertybar_add_floor_event: {

    id: "eAddFloor"
},
propertybar_color_mixPaint_event: {

    id: "eColorMixPaint",
    params: ["contentType"]
},
toolbar_toolBar_material_brush_event: {

    id: "eMaterialBrush",
    params: ["sEnvironment"]
},
toolbar_toolBar_material_brush_suck_event: {

    id: "eMaterialBrushSuck",
    params: ["sEnvironment",
        "seekId"]
},
toolbar_privacy_click_share_enum_event: {

    id: "eClickShareEnum",
    params: ["IF_env",
        "isHover"]
},
toolbar_privacy_join_the_challenges_event: {

    id: "eJoinTheChallenges",
    params: ["IF_env"]
},
recommendation_plugin_right_propertybar_model_event: {

    id: "eUseModelRecommend",
    params: ["GUID"]
},
recommendation_plugin_right_propertybar_batch_event: {

    id: "eShuffleModelRecommendation"
},
propertybar_plugin_right_propertybar_room_tile_processing_event: {

    id: "eCutTile"
},
toolbar_toolBar_export_room_layout_pic_event: {

    id: "eExportRoomLayoutPic",
    params: ["sWithFurniture"]
},
toolbar_toolBar_export_tile_layout_pic_event: {

    id: "eExportTileLayoutPic",
    params: ["result"]
},
toolbar_toolbar_design_save_event: {

    id: "eSave",
    params: ["userID",
        "designID",
        "designUrl"]
},
toolbar_design_save_successfully_event: {

    id: "eSaveSuccessfully",
    params: ["userID",
        "designID"]
},
toolbar_design_save_failure_event: {

    id: "eSaveFailed",
    params: ["userID",
        "designID"]
},
toolbar_toolbar_help_interface_event: {

    id: "eClickUIGuide"
},
toolbar_toolbar_help_active_tips_event: {

    id: "eClickToolGuide"
},
toolbar_help_update_log_event: {

    id: "eClickUpdateLog"
},
toolbar_toolbar_help_center_event: {

    id: "eOpenHelpCenter"
},
toolbar_toolbar_upload_room_picture_event: {

    id: "eUploadRoomPic"
},
toolbar_toolbar_upload_cad_event: {

    id: "eUploadCAD"
},
toolbar_toolbar_save_origin_layout: {

    id: "eSaveOriginLayout",
    params: ["designId"]
},
toolbar_toolbar_submit_to_room_library_event: {

    id: "eSubmitToRoomLib"
},
propertybar_stair_property_change_lightband_switch_event: {

    id: "stairPropertyChangeLightBandSwitch"
},
catalog_catalog_large_view_event: {

    id: "eViewThumbnailDetail",
    params: ["modelID"]
},
catalog_catalog_large_product_click_event: {

    id: "eProductDetailClick",
    params: ["modelID",
        "brand",
        "channelCode"]
},
catalog_catalog_search_by_image_event: {

    id: "eSearchByImage"
},
catalog_create_favorate_folder: {

    id: "eCreateFavorateFolder"
},
fpcollection_plugin_fpCollection_button_event: {

    id: "eSearchLayout",
    params: ["searchStr"]
},
fpcollection_plugin_fpCollection_start_design_event: {

    id: "eUseRoomLayout"
},
render_plugin_render_ui_expose_event: {

    id: "eRenderMainUIExposed"
},
render_plugin_camera_fov_change_event: {

    id: "eRenderCameraPanelFovChanged",
    params: ["Fov"]
},
render_plugin_camera_near_change_event: {

    id: "eRenderCameraPanelNearChanged",
    params: ["Near"]
},
render_plugin_camera_position_save_event: {

    id: "eRenderCameraPanelPositionSaved"
},
render_plugin_render_submit_preview_event: {

    id: "eRenderFastPreviewButtonClick",
    params: ["userID",
        "designID",
        "sResolution",
        "sRenderType",
        "sProportion",
        "sRenderTemplate",
        "sRenderHdr",
        "HdrRotation",
        "HdrExposure"]
},
render_plugin_render_submit_preview_result_event: {

    id: "eRenderFastPreviewPictureClick",
    params: []
},
render_plugin_render_submit_event: {

    id: "eRender",
    params: ["userID",
        "designID",
        "sResolution",
        "sRenderType",
        "sProportion",
        "sRenderTemplate",
        "sRenderHdr",
        "HdrRotation",
        "HdrExposure"]
},
render_plugin_ribp_click_event: {

    id: "eRibpClick",
    params: ["detailViewer",
        "gridViewer"]
},
render_plugin_select_light_template: {

    id: "eRendeLightningSelectTemplate",
    params: ["sTemplateType",
        "sTemplateName"]
},
render_plugin_render_entry: {

    id: "eRenderEntry",
    params: ["designID"]
},
render_plugin_show_render_notice: {

    id: "eRenderSplashDialogExposure"
},
render_plugin_show_render_notice_click: {

    id: "eRenderSplashDialogClick"
},
render_plugin_show_render_notice_close: {

    id: "eRenderSplashDialogClose"
},
render_plugin_dialog_operation_event_button_expose: {

    id: "eRenderDialogOperationEventButtonExpose"
},
render_plugin_dialog_operation_event_button_click: {

    id: "eRenderDialogOperationEventButtonClick",
    params: ["pictureType"]
},
render_plugin_render_click_camera_setting: {

    id: "eClickCameraSetting"
},
render_plugin_render_click_camera_clip: {

    id: "eCameraCutMode",
    params: ["sCameraCliped"]
},
render_plugin_manullighting_submit_preview_event: {

    id: "eRenderLightFastPreviewButtonClick",
    params: ["userID",
        "designID",
        "sResolution",
        "sRenderType",
        "sProportion",
        "sRenderTemplate",
        "sRenderHdr",
        "HdrRotation",
        "HdrExposure"]
},
render_plugin_manullighting_submit_preview_result_event: {

    id: "eRenderLightFastPreviewPictureClick",
    params: []
},
render_plugin_manullighting_applied_template: {

    id: "eManuallighting",
    params: ["sLightingTemplate"]
},
render_plugin_manullighting_select_affect_specular: {

    id: "eRenderLightAffectSpecular",
    params: ["sVirtualLights"]
},
render_plugin_manullighting_set_size_multiplier: {

    id: "eRenderSunlightSizeMultiplierChanged",
    params: ["sizeMulitiplier"]
},
render_plugin_manullighting_click_virtual_light: {

    id: "eRenderLightingVirtualLights",
    params: ["sVirtualLights"]
},
render_plugin_apply_to_same_type_light: {

    id: "eRenderApplyToSameTypeLightsButton",
    params: ["sScope",
        "sName"]
},
render_plugin_click_senior_setting_tab: {

    id: "eRenderAdvSettingsTabClicked"
},
render_plugin_set_senior_setting: {

    id: "eRenderAdvSettings",
    params: ["saturation",
        "ao"]
},
render_plugin_click_event_entry: {

    id: "eRenderOperationEventButtonClick",
    params: ["userID"]
},
render_plugin_manullighting_change_template: {

    id: "eRenderLightSwtichTemplate",
    params: ["sLightingTemplate"]
},
render_plugin_manullighting_enter: {

    id: "eRenderLightEnvExposed"
},
render_plugin_manullighting_autoExposure_click: {

    id: "eRenderLightingAutoExposureClicked"
},
render_light_switch_target_mode: {

    id: "eRenderLightSwitchTargetMode",
    params: ["sName",
        "sTrigger"]
},
render_light_target_mode_switch_selected: {

    id: "eRendeLightTargetModeSwitchSelected",
    params: ["sName",
        "sSelectedObject"]
},
render_light_switch_global_target_mode: {

    id: "eRenderLightSwitchGlobalTargetMode",
    params: ["sCurrentState"]
},
toolbar_toolBar_new_event: {

    id: "eNewDesign"
},
opendesign_open_design_edit: {

    id: "design_edit",
    params: ["design_id",
        "where",
        "entry",
        "language",
        "fromBeginnerGuide"]
},
opendesign_clk_course_event: {

    id: "eWelcomeClkCourse"
},
opendesign_clk_card_event: {

    id: "eWelcomeClkCard",
    params: ["type"]
},
opendesign_open_recycle_bin: {

    id: "eOpenRecycleBin"
},
camera_plugin_style_viewport_clip_event: {

    id: "eCameraCutMode"
},
performancemode_render_speed_level_2_event: {

    id: "eBalancedMode"
},
performancemode_render_speed_level_1_event: {

    id: "eQualityFirst"
},
performancemode_render_speed_level_3_event: {

    id: "ePerformanceFirst"
},
recommendation_plugin_right_propertybar_recommandcategory_event: {

    id: "eUseCategoryRecommend",
    params: ["CategoryName"]
},
render_plugin_render_sun_light_event: {

    id: "eRenderSunSetting"
},
render_plugin_render_temperature_customized_event: {

    id: "eRenderSettingLights"
},
render_project_dnstool_share_event: {

    id: "eRenderShare"
},
render_project_dnstool_camera_event: {

    id: "eRenderWithSameCameraSetting"
},
render_plugin_settings_advanced_tab_event: {

    id: "eRenderAdvSettingsTabClicked"
},
camera_camera_view_mode_position_event: {

    id: "eClickCameraPosition"
},
camera_camera_view_mode_setting_event: {

    id: "eClickCameraSetting"
},
camera_project_save_camera_position_event: {

    id: "eSaveCameraSetting"
},
camera_camera_firstperson_view_event: {

    id: "eSwitchFirstView"
},
camera_camera_orbit_view_event: {

    id: "eSwitchBirdView"
},
statusbar_contextmenu_viewmode_plane_event: {

    id: "eSwitch2DLayout"
},
statusbar_contextmenu_viewmode_rcp_event: {

    id: "eSwitchCeilingLayout"
},
statusbar_contextmenu_viewmode_elevation_event: {

    id: "eSwitchElevation"
},
statusbar_camera_visible_event: {

    id: "eCameraVisible",
    params: ["isVisible",
        "primaryViewMode",
        "secondaryViewMode"]
},
catalog_catalog_sort_name_default_event: {

    id: "eViewDefault"
},
catalog_catalog_sort_name_create_event: {

    id: "eViewLatest"
},
catalog_catalog_load_sample_full_room_event: {

    id: "eApplyAllRooms",
    params: ["sampleRoomID"]
},
catalog_catalog_load_sample_single_room_event: {

    id: "eApplySingleRoom",
    params: ["sampleRoomID"]
},
catalog_catalog_use_material_pick_up_model_event: {

    id: "eUseSampleroomLeftModel",
    params: ["sModelID"]
},
catalog_catalog_load_hard_sample_room_event: {

    id: "eFinishImport",
    params: ["sSampleroomID"]
},
catalog_catalog_load_soft_sample_room_event: {

    id: "eFurnishingImport",
    params: ["sSampleroomID"]
},
catalog_efficient_mode_entry_click_event: {

    id: "catalogefficientmodeentryclick",
    params: ["env",
        "IF_env",
        "isOpen",
        "menuName"]
},
catalog_move_replace_panel_event: {

    id: "MoveReplacePanel",
    params: ["env",
        "IF_env"]
},
catalog_callup_the_replacement_panel: {

    id: "CallUpTheReplacementPanel",
    params: ["env",
        "IF_env"]
},
catalog_click_the_menu: {

    id: "ClickTheMenu",
    params: ["menuName",
        "openCatalogType",
        "env",
        "IF_env"]
},
catalog_expand_catalog: {

    id: "CatalogExpansion",
    params: ["categoryName",
        "expandCatalogType",
        "env",
        "IF_env",
        "isOpen",
        "menuName"]
},
rightmenu_define_pavingpoint_event: {

    id: "eRightMenuDefinePavingPoint"
},
rightmenu_confirm_pavingpoint_event: {

    id: "eRightMenuConfirmPavingPoint"
},
propertybar_define_pavingpoint_event: {

    id: "ePropertybarDefinePavingPoint",
    params: ["entityID"]
},
toolbar_define_pavingpoint_event: {

    id: "eToolbarDefinePavingPoint"
},
rightmenu_add_region_event: {

    id: "eMixpaintRightmenuAddRegion"
},
toolbar_add_region_event: {

    id: "eMixpaintToolbarAddRegion"
},
rightmenu_copy_region_event: {

    id: "eMixpaintRightmenuCopyRegion"
},
toolbar_copy_region_event: {

    id: "eMixpaintToolbarCopyRegion"
},
rightmenu_add_boundary_event: {

    id: "eMixpaintRightmenuAddBoundary"
},
toolbar_add_boundary_event: {

    id: "eMixpaintToolbarAddBoundary"
},
rightmenu_replace_material_event: {

    id: "eMixpaintRightmenuReplaceMaterial"
},
rightmenu_edit_customizedmaterial_unit_event: {

    id: "eMixpaintRightmenuCustomizedMaterialUnit"
},
propertybar_mixpaint_rotate_material_event: {

    id: "eMixpaintRotateMaterial"
},
propertybar_mixpaint_align_material_event: {

    id: "eMixpaintAlignMaterial"
},
propertybar_mixpaint_slider_rotate_material_event: {

    id: "eMixpaintSliderRotateMaterial"
},
propertybar_mixpaint_offset_material_event: {

    id: "eMixpaintOffsetMaterial"
},
toolbar_leftPanel_room_freeWall_edge_mode_event: {

    id: "eEdgeModeWall"
},
toolbar_leftPanel_room_freeWall_center_mode_event: {

    id: "eCenterModeWall"
},
toolbar_toolBar_draw_square_room_event: {

    id: "eDrawSquareRoom"
},
catalog_leftPanel_room_freeWall_edge_mode_event: {

    id: "eEdgeModeWall"
},
catalog_leftPanel_room_freeWall_center_mode_event: {

    id: "eCenterModeWall"
},
catalog_leftPanel_draw_square_room_event: {

    id: "eDrawSquareRoom"
},
catalog_ceiling_div_event: {

    id: "eDivCeilingArea"
},
toolbar_toolbar_wall_setting_event: {

    id: "eWallSetting"
},
propertybar_add_baseboard_event: {

    id: "eAddBaseBoard"
},
propertybar_add_cornice_event: {

    id: "eAddCornice"
},
propertybar_wallboard_apply_to_wall_event: {

    id: "eApplyWallboardToWall"
},
propertybar_wallboard_apply_to_room_event: {

    id: "eApplyWallboardToRoom"
},
propertybar_move_attribute_panel_event: {

    id: "MoveAttributePanel",
    params: ["env",
        "IF_env"]
},
customize_customized_feature_wall_event: {

    id: "eCreateCustomizedFeatureWall",
    params: ["diySize"]
},
customize_customized_ceiling_event: {

    id: "eCreateCustomizedCeiling",
    params: ["diySize"]
},
customize_customized_platform_event: {

    id: "eCreateCustomizedPlatform",
    params: ["diySize"]
},
customize_customized_furniture_event: {

    id: "eCreateCustomizedFurniture",
    params: ["diySize"]
},
customize_customized_fixed_furniture_event: {

    id: "eCreateCustomizedFixedFurniture",
    params: ["diySize"]
},
customize_customized_personalized_model_event: {

    id: "eCreateCustomizedPersonalizedModel",
    params: ["diySize"]
},
customize_customized_togglewireframemode_event: {

    id: "eToggleWireFrameMode"
},
customize_customized_togglefacewireframematerialmode_event: {

    id: "eToggleFaceWireFrameMaterialMode"
},
customize_customized_togglefacewireframemode_event: {

    id: "eToggleFaceWireFramemode"
},
toolbar_customized_model_extrude_event: {

    id: "eCustomizedModelExtrude"
},
toolbar_customized_model_offset_event: {

    id: "eCustomizedModeloffset"
},
toolbar_customized_model_sweep_event: {

    id: "eCustomizedModelsweep"
},
toolbar_customized_model_lightband_event: {

    id: "eCustomizedModelLightbandCreate"
},
toolbar_customized_model_lineraid_event: {

    id: "eCustomizedModelLineraidCreate"
},
toolbar_customized_add_text_event: {

    id: "eDIYAddText"
},
toolbar_customized_model_autoCeiling_event: {

    id: "eCustomizedAutoCeilingCreate"
},
toolbar_customized_ellipse_event: {

    id: "eDiyDrawEllipse"
},
toolbar_customized_circle_event: {

    id: "eDiyDrawCircle"
},
toolbar_customized_fillet_event: {

    id: "eDiyDrawFillet"
},
toolbar_customized_arch_event: {

    id: "eDiyDrawArch"
},
toolbar_customized_rect_event: {

    id: "eDiyDrawRect"
},
toolbar_customized_line_event: {

    id: "eDiyDrawLine"
},
toolbar_customized_polygon_event: {

    id: "eDiyDrawPolygon"
},
toolbar_customized_cad_event: {

    id: "eDiyImportCad"
},
toolbar_diy_show_aid_event: {

    id: "eShowAid",
    params: ["IF_env"]
},
toolbar_diy_hide_aid_event: {

    id: "eHideAid",
    params: ["IF_env"]
},
toolbar_diy_draw_arch_event: {

    id: "eDrawArch",
    params: ["IF_env"]
},
toolbar_diy_draw_ellipse_event: {

    id: "eDrawEllipse",
    params: ["IF_env"]
},
toolbar_diy_import_cad_event: {

    id: "eDrawImportCAD",
    params: ["IF_env"]
},
toolbar_diy_2d_projection_event: {

    id: "e2DProjection",
    params: ["IF_env"]
},
toolbar_diy_extrude_face_event: {

    id: "eExtrude",
    params: ["IF_env"]
},
toolbar_diy_sweep_event: {

    id: "eSweep",
    params: ["IF_env"]
},
toolbar_diy_fillet_event: {

    id: "eFillet",
    params: ["IF_env",
        "design_id"]
},
toolbar_diy_draw_curve_event: {

    id: "eDrawCurve",
    params: ["IF_env",
        "design_id"]
},
toolbar_diy_revolve_event: {

    id: "eRevolve",
    params: ["IF_env"]
},
toolbar_diy_linear_array_event: {

    id: "eArrayElement",
    params: ["IF_env"]
},
toolbar_diy_arc_array_event: {

    id: "eArcArrayElement",
    params: ["IF_env"]
},
toolbar_diy_curve_array_event: {

    id: "eCurveArrayElement",
    params: ["IF_env",
        "design_id"]
},
toolbar_diy_loft_event: {

    id: "eLoft",
    params: ["IF_env",
        "design_id"]
},
toolbar_diy_reverse_face_event: {

    id: "eReverseFace",
    params: ["IF_env"]
},
toolbar_diy_create_text_event: {

    id: "eCreateText",
    params: ["IF_env"]
},
toolbar_diy_move_event: {

    id: "eMove",
    params: ["IF_env"]
},
toolbar_diy_rotate_event: {

    id: "eRotate",
    params: ["IF_env"]
},
toolbar_diy_ungroup_event: {

    id: "eUngroup",
    params: ["IF_env"]
},
toolbar_diy_group_edit_event: {

    id: "eGroupEdit",
    params: ["IF_env"]
},
toolbar_diy_flip_xy_event: {

    id: "eFlipXY",
    params: ["IF_env"]
},
toolbar_diy_flip_yz_event: {

    id: "eFlipYZ",
    params: ["IF_env"]
},
toolbar_diy_flip_xz_event: {

    id: "eFlipXZ",
    params: ["IF_env"]
},
toolbar_diy_copy_event: {

    id: "eDiyCopy",
    params: ["IF_env"]
},
toolbar_diy_paste_event: {

    id: "ePaste",
    params: ["IF_env"]
},
toolbar_diy_toggle_axonmetric_event: {

    id: "eToggleAxonmetric",
    params: ["IF_env"]
},
toolbar_diy_toggle_perspective_event: {

    id: "eTogglePerspective",
    params: ["IF_env"]
},
toolbar_diy_choose_view_mode_event: {

    id: "eChooseViewMode",
    params: ["IF_env",
        "View_mode"]
},
toolbar_diy_attach_material_event: {

    id: "eAttachMaterial",
    params: ["IF_env"]
},
toolbar_diy_hide_event: {

    id: "eHide",
    params: ["IF_env"]
},
toolbar_diy_unhide_last_event: {

    id: "eUnhideLast",
    params: ["IF_env"]
},
toolbar_diy_unhide_all_event: {

    id: "eUnhideAll",
    params: ["IF_env"]
},
toolbar_diy_toggle_furniture_display_event: {

    id: "eToggleFurnitureDisplay",
    params: ["IF_env"]
},
toolbar_diy_toggle_room_display_event: {

    id: "eToggleRoomDisplay",
    params: ["IF_env"]
},
toolbar_diy_zoom_to_selection_event: {

    id: "eZoomToSelection",
    params: ["IF_env"]
},
toolbar_diy_zoom_to_extent_event: {

    id: "eZoomToExtent",
    params: ["IF_env"]
},
toolbar_diy_draw_line_aid_event: {

    id: "eDrawLinearAid",
    params: ["IF_env"]
},
toolbar_diy_draw_radial_aid_event: {

    id: "eDrawRadialAid",
    params: ["IF_env"]
},
toolbar_diy_delete_all_aid_event: {

    id: "eDeleteAllAid",
    params: ["IF_env"]
},
toolbar_diy_right_click_menu_event: {

    id: "eRightClickMenu",
    params: ["IF_env"]
},
toolbar_diy_right_box_select_event: {

    id: "eFrameSelection",
    params: ["IF_env"]
},
toolbar_diy_short_cut_event: {

    id: "eShortcut",
    params: ["IF_env"]
},
toolbar_diy_design_college_event: {

    id: "eDesignCollege",
    params: ["IF_env"]
},
toolbar_diy_feed_back_event: {

    id: "eSendMyFeedback",
    params: ["IF_env"]
},
toolbar_diy_update_log_event: {

    id: "eUpdateLog",
    params: ["IF_env"]
},
toolbar_diy_view_model_line_event: {

    id: "eViewModeLine",
    params: ["IF_env"]
},
toolbar_diy_view_modeline_material_event: {

    id: "eViewModeLineMaterial",
    params: ["IF_env"]
},
toolbar_diy_exit_continue_event: {

    id: "eExitDIYContinue"
},
toolbar_diy_exit_cancle_event: {

    id: "eExitDIYCancel"
},
toolbar_diy_exit_close_event: {

    id: "eExitDIYClose"
},
toolbar_diy_exit_not_remind_event: {

    id: "eExitDIYNotRemind"
},
toolbar_diy_open_tree_event: {

    id: "eLayerOpen",
    params: ["IF_env"]
},
toolbar_diy_tree_type_event: {

    id: "eLayerType",
    params: ["IF_env"]
},
toolbar_diy_tree_unhide_event: {

    id: "eLayerUnhide",
    params: ["IF_env"]
},
toolbar_diy_tree_select_event: {

    id: "eLayerSelect",
    params: ["IF_env"]
},
toolbar_diy_create_component_event: {

    id: "eComponent",
    params: ["IF_env"]
},
toolbar_diy_room_switch_event: {

    id: "eRoomSwitch",
    params: ["IF_env"]
},
toolbar_diy_split_edge_event: {

    id: "eSplitEdge",
    params: ["IF_env"]
},
toolbar_diy_merge_edge_event: {

    id: "eMergeEdge",
    params: ["IF_env"]
},
toolbar_diy_show_editorRef_event: {

    id: "eShowEditorRef",
    params: ["IF_env"]
},
toolbar_diy_apply_shell_mat_event: {

    id: "eApplyShellMaterial",
    params: ["IF_env"]
},
toolbar_diy_scale_event: {

    id: "eScale",
    params: ["IF_env"]
},
toolbar_diy_flip_customize_event: {

    id: "eFlipCustomize",
    params: ["IF_env"]
},
toolbar_diy_to_pave_event: {

    id: "eToPave",
    params: ["IF_env"]
},
toolbar_diy_Guide_event: {

    id: "eGuide",
    params: ["IF_env",
        "step"]
},
toolbar_diy_bool_insect_event: {

    id: "eBoolInsect",
    params: ["IF_env"]
},
toolbar_diy_bool_union_event: {

    id: "eBoolUnion",
    params: ["IF_env"]
},
toolbar_diy_bool_diff_event: {

    id: "eBoolDiff",
    params: ["IF_env"]
},
toolbar_diy_import_img_event: {

    id: "eImageImport",
    params: ["IF_env"]
},
toolbar_diy_text_snap_event: {

    id: "eTextSnap",
    params: ["IF_env"]
},
toolbar_diy_gizmo_event: {

    id: "eDIYGizmo",
    params: ["IF_env"]
},
toolbar_plugin_add_guide_line_event: {

    id: "eAddGuidelines",
    params: ["env"]
},
toolbar_plugin_clean_guide_line_event: {

    id: "eCleanGuidelines",
    params: ["env"]
},
toolbar_plugin_customizedcabinet_toolbar_customize_cabinet_event: {

    id: "eCustomizedCabinet"
},
toolbar_plugin_customizedcabinet_toolbar_customize_wardrobe_event: {

    id: "eCustomizedWardrobe"
},
toolbar_share_design_event: {

    id: "eShareDesign",
    params: ["sUID",
        "designID"]
},
toolbar_share_design_console_event: {

    id: "eSharePopConsoleClick",
    params: ["sUID",
        "designID"]
},
toolbar_share_design_upgrade_event: {

    id: "eSharePopUpgradeClick",
    params: ["sUID",
        "designID"]
},
catalog_plugin_customizedcabinet_toolbar_customize_cabinet_event: {

    id: "eCustomizedCabinet"
},
catalog_plugin_customizedcabinet_toolbar_customize_wardrobe_event: {

    id: "eCustomizedWardrobe"
},
cabinet_cabinet_style_setting_event: {

    id: "eCabinetStyleSetting"
},
cabinet_cabinet_style_setting_apply_event: {

    id: "eCabinetStyleSettingApply",
    params: ["GUID"]
},
cabinet_cabinet_open_all_door_event: {

    id: "eCabinetOpenAll"
},
cabinet_cabinet_step_open_door_event: {

    id: "eCabinetStepOpen"
},
cabinet_cabinet_close_all_door_event: {

    id: "eCabinetCloseAll"
},
toolbar_ruler_event: {

    id: "eRuler",
    params: ["sEnvironment"]
},
cabinet_cabinet_3d_ruler_event: {

    id: "eCabinet3DRuler"
},
cabinet_cabinet_bom_event: {

    id: "eCabinetBOM"
},
cabinet_cabinet_clean_accessories_event: {

    id: "eCabinetCleanAccessories"
},
cabinet_cabinet_clean_handles_event: {

    id: "eCabinetCleanHandles"
},
toolbar_clean_furnitures_event: {

    id: "eCleanFurnitures"
},
cabinet_cabinet_door_divide_event: {

    id: "eCabinetDoorDivide",
    params: ["DivideType"]
},
statusbar_display_mode_event: {

    id: "eDisplayMode",
    params: ["sEnvironment",
        "sDisplayMode"]
},
cabinet_cabinet_style_brush_event: {

    id: "eCabinetStyleBrush"
},
cabinet_cabinet_material_style_brush_event: {

    id: "eCabinetMaterialStyleBrush"
},
cabinet_cabinet_selection_method_event: {

    id: "eCabinetSelectionMethod",
    params: ["sSelectionMethod"]
},
cabinet_cabinet_generate_countertop_event: {

    id: "eCabinetGenerateCountertop",
    params: ["sWorksurfaceWay"]
},
cabinet_cabinet_generate_topline_event: {

    id: "eCabinetGenerateTopline"
},
cabinet_cabinet_generate_toekick_event: {

    id: "eCabinetGenerateToekick"
},
cabinet_cabinet_generate_lightline_event: {

    id: "eCabinetGenerateLampLine"
},
cabinet_cabinet_board_equation_event: {

    id: "eCabinetBoardEquation"
},
cabinet_cabinet_show_all_event: {

    id: "eCabinetShowAll"
},
cabinet_cabinet_auto_layout_event: {

    id: "eCabinetAutoLayout",
    params: ["CustomerHeight",
        "LayoutType",
        "SucessAutoLayout"]
},
cabinet_cabinet_auto_accessories_event: {

    id: "eCabinetAutoAccessories"
},
cabinet_wardrobe_generate_slidingdoor_event: {

    id: "eCabinetGenerateSlidingDoor"
},
cabinet_wardrobe_switch_to_leftmenu_event: {

    id: "eSwitch2LCM"
},
cabinet_wardrobe_switch_to_rightmenu_event: {

    id: "eSwitch2RCM"
},
cabinet_wardrobe_click_from_leftmenu_event: {

    id: "eClickFromLeftMenu"
},
cabinet_wardrobe_click_from_rightmenu_event: {

    id: "eClickFromRightMenu"
},
cabinet_cabinet_view_setting_event: {

    id: "eCabinetViewSetting",
    params: ["viewSettingFieldName"]
},
cabinet_add_product_event: {

    id: "eCabinetAddCabinet",
    params: ["GUID"]
},
cabinet_delete_product_event: {

    id: "eCabinetDeleteObject",
    params: ["DeleteClass"]
},
cabinet_cabinet_apply_current_event: {

    id: "eCabinetApplyCurrent"
},
cabinet_cabinet_apply_sametype_event: {

    id: "eCabinetApplySameType"
},
cabinet_cabinet_apply_all_event: {

    id: "eCabinetApplyAll"
},
toolbar_toolBar_export_dwg_event: {

    id: "eExportCAD"
},
catalog_add_customized_product_to_catalog_event: {

    id: "eAddToMyCatalog",
    params: ["sModelType",
        "GUID"]
},
render_plugin_ribp_upgrade_pixel_event: {

    id: "eUpgradeResolution"
},
dwgexport_dwgexport_create_cad_event: {

    id: "eExportCAD",
    params: ["CADType"]
},
dwgexport_dwgexport_edit_cad_event: {

    id: "eEditCAD",
    params: ["CADType"]
},
dwgexport_dwgexport_export_cad_result_event: {

    id: "eExportCADResult",
    params: ["designId",
        "jobId",
        "success",
        "errorType"]
},
dwgexport_dwgexport_export_construction_cad: {

    id: "eExportConstructionCAD",
    params: ["designId",
        "CADType",
        "CADSpace",
        "CADFormat",
        "fileType"]
},
dwgimport_dwgimport_upload_cad_file_event: {

    id: "eUploadCADFile"
},
dwgimport_dwgimport_upload_cad_result_event: {

    id: "eUploadCADResult",
    params: ["uploadCADUrl",
        "success",
        "errorType"]
},
dwgimport_dwgimport_delete_wall_event: {

    id: "eUploadCADClear",
    params: ["uploadCADUrl"]
},
dwgimport_dwgimport_clear_canvas_event: {

    id: "eClearCanvas",
    params: ["deleteBackground"]
},
edit_edit_replace_opening_pocket_material_event: {

    id: "eReplaceOpeningPocketMaterial",
    params: ["openingType"]
},
edit_edit_dont_replace_opening_pocket_material_event: {

    id: "eDontReplaceOpeningPocketMaterial",
    params: ["openingType"]
},
underlayimg_auto_generate_from_pic_click_event: {

    id: "eAutoGenerateFromPic"
},
underlayimg_generate_room_layout_from_pic_event: {

    id: "eGenRoomLayoutFromPic"
},
underlayimg_draw_room_layout_manually_from_pic_event: {

    id: "eDrawRoomLayoutManuallyFromPic"
},
catalog_catalog_use_template_event: {

    id: "eUseTileTemplate",
    params: ["sTileTemplateName"]
},
render_set_rgb_event: {

    id: "eLightRGB",
    params: ["hColor"]
},
recommendation_apply_recommend_button_event: {

    id: "eSmartSoftDecoApply",
    params: ["sTriggerType",
        "sRoomName",
        "sHouseStyle",
        "softDecoPlanIndex",
        "sModelId",
        "sDesignId"]
},
recommendation_restore_recommend_button_event: {

    id: "eSmartSoftDecoRestoreButtonClick",
    params: ["sDesignId"]
},
recommendation_design_rating_satisfied_event: {

    id: "eAIDesignRating_ThumbsUp",
    params: ["source"]
},
recommendation_design_rating_unsatisfied_event: {

    id: "eAIDesignRating_ThumbsDown",
    params: ["source"]
},
recommendation_close_recommend_button_event: {

    id: "eSmartSoftDecoCloseButtonClick"
},
recommendation_close_dynamic_recommend_button_event: {

    id: "eCloseSmartSoftDeco"
},
userinfo_my_workbench_event: {

    id: "eBacktoWorkbench",
    params: ["env"]
},
catalog_plugin_mixpaint_draw_line_event: {

    id: "eDrawLine",
    params: ["IF_env"]
},
catalog_plugin_mixpaint_draw_rec_event: {

    id: "eDrawRectangle",
    params: ["IF_env"]
},
catalog_plugin_mixpaint_draw_regularPolygon_event: {

    id: "eDrawRegularPolygon",
    params: ["IF_env"]
},
catalog_plugin_mixpaint_draw_circle_event: {

    id: "eDrawCircle",
    params: ["IF_env"]
},
catalog_plugin_mixpaint_draw_fillet_event: {

    id: "eDrawFillet",
    params: ["IF_env"]
},
catalog_plugin_mixpaint_suspendedCeiling: {

    id: "ePlatePic",
    params: ["mode",
        "type"]
},
toolbar_plugin_mixpaint_switch_mode_event: {

    id: "eMPSwitchMode"
},
rightmenu_plugin_mixpaint_auto_seam_event: {

    id: "eAutoSeam"
},
rightmenu_plugin_mixpaint_calculate_brick_event: {

    id: "eCalculateRec",
    params: ["mode"]
},
customize_plugin_mixpaint_enter_env_event: {

    id: "eMixpaintEnv",
    params: ["IF_env"]
},
propertybar_mixpaint_pattern_apply_mat_size_event: {

    id: "eMixpaintPatternApplyMatSize"
},
toolbar_plugin_concealedworkV2_enter_env_event: {

    id: "eConcealedWorkEnv"
},
toolbar_plugin_concealedworkV2_auto_place_event: {

    id: "eConcealedWorkAutoPlace",
    params: ["placeType"]
},
toolbar_plugin_concealedworkV2_manual_tube_event: {

    id: "eConcealedWorkManualTube",
    params: ["tubeType"]
},
toolbar_plugin_concealedworkV2_manual_lc_event: {

    id: "eConcealedWorkManualLC"
},
toolbar_plugin_concealedworkV2_power_setting_event: {

    id: "eConcealedWorkPowerSetting"
},
customize_plugin_concealedworkV2_auto_power_event: {

    id: "eConcealedWorkAutoPower"
},
customize_plugin_concealedworkV2_power_add_crt_event: {

    id: "eConcealedWorkPowerAddCrt",
    params: ["crtType"]
},
toolbar_plugin_concealedworkV2_crt_setting_event: {

    id: "eConcealedWorkCrtSetting"
},
customize_plugin_concealedworkV2_auto_crt_event: {

    id: "eConcealedWorkAutoCrt"
},
customize_plugin_concealedworkV2_crt_add_crt_event: {

    id: "eConcealedWorkCrtAddCrt",
    params: ["crtType"]
},
toolbar_plugin_concealedworkV2_lc_setting_event: {

    id: "eConcealedWorkLCSetting"
},
customize_plugin_concealedworkV2_auto_lc_event: {

    id: "eConcealedWorkAutoLC"
},
customize_plugin_concealedworkV2_lc_add_logic_event: {

    id: "eConcealedWorkLCAddLogic"
},
toolbar_plugin_concealedworkV2_auto_tube_event: {

    id: "eConcealedWorkAutoTube",
    params: ["tubeType"]
},
customize_plugin_concealedworkV2_smart_event: {

    id: "eConcealedWorkSmart",
    params: ["autoType"]
},
customize_plugin_concealedworkV2_smartDesign_precheck_event: {

    id: "eSmartDesignPrecheck",
    params: ["userID",
        "failedStepNum"]
},
customize_plugin_concealedworkV2_smartDesign_result_event: {

    id: "eSmartDesignResult",
    params: ["userID",
        "failedStepNum"]
},
rightmenu_2Dsketch_2D_array_event: {

    id: "eArray",
    params: ["obj",
        "env"]
},
rightmenu_arc_array_event: {

    id: "eArcArray"
},
rightmenu_2Dsketch_copy_region_event: {

    id: "eToolbarCopyRegion",
    params: ["IF_env"]
},
rightmenu_2Dsketch_line_to_arc_event: {

    id: "eLineToArc",
    params: ["IF_env"]
},
catalog_apply_plate_event: {

    id: "eApplyPlate",
    params: ["IF_env"]
},
render_plugin_edit_image_save_image_event: {

    id: "eRendeSavePS",
    params: ["sPsFilterTemplate",
        "sPsClipper",
        "sWatermark",
        "sUserLevel",
        "sPictureType",
        "sPictureResolution"]
},
render_plugin_lighting_sunshine_status_event: {

    id: "eRenderLightingSunshineStatus"
},
render_hdr_setting_click_event: {

    id: "eRenderHDRSettingClick",
    params: ["sHdrName",
        "sHdrTabName"]
},
rightmenu_clone_background_wall_event: {

    id: "eCloneBackgroundWall"
},
rightmenu_plugin_modeling_change_edit_object_event: {

    id: "eSwitchModelingObject",
    params: ["IF_env"]
},
propertybar_plugin_customized_tile_process_engroove_event: {

    id: "eEngroove"
},
propertybar_plugin_customized_tile_process_chamfer_event: {

    id: "eChamfer"
},
edit_plugin_customized_tile_process_edit_texture_event: {

    id: "eEditTexture"
},
rightmenu_mixpaint_multiple_face_connect_event: {

    id: "eCreateContinuousSurface",
    params: ["IF_obj"]
},
recommendation_accessories_button_click_event: {

    id: "eAIAccessories",
    params: ["sTargetModelCategory",
        "sTargetModelStyle"]
},
recommendation_accessories_live_hint_close_event: {

    id: "eCloseAIAccessoriesToast"
},
recommendation_accessories_live_hint_try_another_event: {

    id: "eTryAnotherAIAccessories"
},
recommendation_accessories_live_hint_reset_event: {

    id: "eResetAIAccessories"
},
recommendation_plugin_right_propertybar_use_model_event: {

    id: "eModelRecommendation",
    params: ["pid"]
},
recommendation_accessories_soft_cloth_event: {

    id: "eClothesinAIAccessories",
    params: ["sCategory"]
},
Hotkey_movecontent_event: {

    id: "eHotkeyMoveContent",
    params: ["modelid"]
},
command_command_copy_model_event: {

    id: "eCopy",
    params: ["contentType",
        "status"]
},
render_plugin_render_camera_panel_height_change: {

    id: "eRenderCameraPanelHeight",
    prams: ["height",
        "sTrgger"]
},
render_plugin_render_camera_panel_pitch_change: {

    id: "eRenderCameraPanelPitch",
    prams: ["pitch",
        "sTrgger"]
},
render_plugin_render_camera_move_ui_click: {

    id: "eRenderCameraMoveUI",
    prams: ["sTabName"]
},
render_plugin_render_lighting_axis_red_changed: {

    id: "eRenderLightingAxisRed",
    prams: ["sLightName",
        "sTrigger"]
},
render_plugin_render_lighting_axis_green_changed: {

    id: "eRenderLightingAxisGreen",
    prams: ["sLightName",
        "sTrigger"]
},
render_plugin_render_lighting_axis_blue_changed: {

    id: "eRenderLightingAxisBlue",
    prams: ["sLightName",
        "sTrigger"]
},
render_plugin_render_lighting_drag: {

    id: "eRenderLightingDrag",
    prams: ["sLightName",
        "sTrigger"]
},
render_plugin_render_lighting_red_axis_drag: {

    id: "eRenderLightingAxisRedDrag",
    prams: ["sLightName"]
},
render_plugin_render_lighting_green_axis_drag: {

    id: "eRenderLightingAxisGreenDrag",
    prams: ["sLightName"]
},
render_plugin_render_lighting_blue_axis_drag: {

    id: "eRenderLightingAxisBlueDrag",
    prams: ["sLightName"]
},
render_plugin_render_virtual_light_delete: {

    id: "eRenderVirtualLightDelete",
    prams: ["sLightName",
        "sTrigger"]
},
customize_plugin_mixpaint_add_plan_to_favorites: {

    id: "eSavePavementScheme"
},
customize_plugin_mixpaint_apply_plan: {

    id: "eApplyPavementScheme",
    params: ["IF_env",
        "IF_obj"]
},
customize_plugin_customizedtiles_add_waterjettile_to_favorites: {

    id: "eSaveWaterMosaicCopy",
    params: ["IF_env"]
},
toolbar_plugin_back_to_old_version_event: {

    id: "eBacktoOldVersion"
},
wholehousecustomization_plugin_env_enter: {

    id: "eWholeHouseCustomization",
    params: ["businessLabel",
        "userId"]
},
wholehousecustomization_darg_product_event: {

    id: "eDragCustomizedFunitrue",
    params: ["dataId",
        "result",
        "userId",
        "businessLabel"]
},
wholehousecustomization_change_cabinet_scale_move_mode_event: {

    id: "eOperateMode",
    params: ["userId",
        "businessLabel"]
},
wholehousecustomization_change_cabinet_selection_mode_event: {

    id: "eSelectMode",
    params: ["userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_material_brush_event: {

    id: "eMaterialBrushNew",
    params: ["result",
        "userId",
        "businessLabel"]
},
wholehousecustomization_generate_table_board_event: {

    id: "eGenerateTableBoard",
    params: ["generateMethod",
        "userId",
        "businessLabel"]
},
wholehousecustomization_generate_caving_line_event: {

    id: "eGenerateCavingLine",
    params: ["generateMethod",
        "userId",
        "businessLabel"]
},
wholehousecustomization_generate_foot_line_event: {

    id: "eGenerateFootline",
    params: ["generateMethod",
        "userId",
        "businessLabel"]
},
wholehousecustomization_generate_lamp_line_event: {

    id: "eGenerateLampLine",
    params: ["generateMethod",
        "userId",
        "businessLabel"]
},
wholehousecustomization_generate_slide_door_event: {

    id: "eGenerateSlideDoor",
    params: ["result",
        "userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_do_remove_group_event: {

    id: "eGroup",
    params: ["operateMethod",
        "userId",
        "businessLabel",
        "IF_env"]
},
wholehousecustomization_cabinet_set_parameter_event: {

    id: "eSetParameter",
    params: ["dataId",
        "userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_copy_event: {

    id: "eCopy",
    params: ["dataId",
        "userId",
        "businessLabel",
        "IF_env"]
},
wholehousecustomization_cabinet_place_event: {

    id: "eFunitruePlace",
    params: ["userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_delete_event: {

    id: "eDelete",
    params: ["userId",
        "businessLabel",
        "IF_env"]
},
wholehousecustomization_cabinet_inteligent_accessory_event: {

    id: "eInteligentAccessory",
    params: ["userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_style_brush_event: {

    id: "eStyleBrush",
    params: ["result",
        "userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_size_measure_two_dimension_event: {

    id: "eSizeMeasureTwoDimension",
    params: ["userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_size_measure_three_dimension_event: {

    id: "eSizeMeasureThreeDimension",
    params: ["userId",
        "businessLabel"]
},
wholehousecustomization_cabinet_display_and_hide_event: {

    id: "eDisplayAndHide",
    params: ["mode",
        "userId",
        "businessLabel"]
},
catalog_client_download_click_event: {

    id: "desktopDownload_click",
    params: ["system"]
},
catalog_client_download_exp_event: {

    id: "desktopDownload_exp",
    params: ["system"]
},
wholehousecustomization_group_operate_event: {

    id: "eGroupOperate",
    params: ["dataId",
        "mode",
        "userId",
        "businessLabel",
        "members"]
},
catalog_ceiling_enter_env_event: {

    id: "eEnterCeilingEnv"
},
catalog_customized_feature_model_env_event: {

    id: "eBackgroundWall"
},
catalog_customized_platform_env_event: {

    id: "eEnterPlatformEnv"
},
rightmenu_enter_diy_material_env_event: {

    id: "eEnterMaterialEnv",
    params: ["entrance",
        "IF_env"]
},
rightmenu_enter_diy_env_event: {

    id: "eEnterDIY1Env",
    params: ["entrance",
        "IF_env"]
},
rightmenu_enter_diy2_env_event: {

    id: "eEnterDIY2Env",
    params: ["entrance",
        "IF_env"]
},
rightmenu_2Dsketch_2D_offset_event: {

    id: "eDrawOffset",
    params: ["IF_env"]
},
catalog_ceiling_use_template_event: {

    id: "eUseCeilingTemplate",
    params: ["sCeilingType"]
},
customize_customized_ceiling_ok_event: {

    id: "eEditCeilingTemplate"
},
catalog_add_finished_ceiling_event: {

    id: "eAddFinishedCeiling"
},
catalog_add_molding_event: {

    id: "eAddMolding",
    params: ["IF_env",
        "sMoldingType"]
},
propertybar_replace_molding_event: {

    id: "eReplaceMolding",
    params: ["IF_env"]
},
toolbar_customizedmodel_molding_brush_event: {

    id: "eUseLineBrush",
    params: ["IF_env"]
},
catalog_add_molding_corner_event: {

    id: "eAddMoldingCorner",
    params: ["IF_env"]
},
catalog_add_light_slot_event: {

    id: "eAddLightSlot",
    params: ["IF_env"]
},
catalog_add_light_band_event: {

    id: "eAddLightBand",
    params: ["IF_env"]
},
catalog_add_light_model_event: {

    id: "eAddLightModel",
    params: ["IF_env"]
},
feedback_submit_event: {

    id: "eFeedbackSubmit",
    params: ["sUploadingClipTicked"]
},
thumbnailview_collapse_auxiliary_views_event: {

    id: "Collapseauxiliaryviews",
    params: ["env",
        "IF_env"]
},
thumbnailview_view_mode_change_event: {

    id: "eThumbnailViewModeChange",
    params: ["type"]
},
thumbnailview_switch_3d_view_event: {

    id: "eThumbnailSwitch3DView",
    params: ["mode"]
},
thumbnailview_select_room_view_event: {

    id: "eThumbnailSelectRoomView"
},
designtemplates_new_design_templates_clk_event: {

    id: "eNewdesignTemplatesClk",
    params: ["from"]
},
designtemplates_new_design_templates_select_event: {

    id: "eNewdesignTemplatesSelect",
    params: ["designID"]
},
designtemplates_new_design_templates_redeem_event: {

    id: "eNewdesignTemplatesRedeem",
    params: ["designID"]
},
designtemplates_new_design_templates_buy_event: {

    id: "eNewdesignTemplatesBuy",
    params: ["designID"]
},
designtemplates_new_design_templates_pay: {

    id: "eNewdesignTemplatesPay",
    params: ["project_id",
        "payment_method"]
},
designtemplates_new_design_templates_member_promotion: {

    id: "eNewdesignTemplatesMemberPromotion"
},
designtemplates_new_design_templates_choose_template_type: {

    id: "eNewdesignTemplatesChooseTemplateType",
    params: ["template_type",
        "from"]
},
modelchannel_pricing_entry_click: {

    id: "membership_clk",
    params: ["source"]
},
modelchannel_custom_purchase_url_click: {

    id: "eCustomPurchaseUrlClick",
    params: ["source_page",
        "type"]
},
modelchannel_styler_member_promotion: {

    id: "modelTrends_memberPromotion_click"
},
modelchannel_package_detail_expose_event: {

    id: "paidModelPackageDetail_expose",
    params: ["mp_id"]
},
modelchannel_info_unlock_click_event: {

    id: "paidModelInfo_unlock_click"
},
modelchannel_info_expose_event: {

    id: "paidModelInfo_expose"
},
modelchannel_package_detail_pay_click_event: {

    id: "paidModelPackageDetail_pay_click",
    params: ["mp_id",
        "m_id",
        "payment_method"]
},
modelchannel_list_click_event: {

    id: "modelPackageList_click",
    params: ["pool_id"]
},
modelchannel_model_PackageDetail_memberPromotion_click: {

    id: "modelPackageDetail_memberPromotion_click"
},
catalog_nceiling_enter_env_event: {

    id: "eEnterNewCeilingEnv"
},
catalog_ncustomized_feature_model_env_event: {

    id: "eNewBackgroundWall"
},
catalog_ncustomized_platform_env_event: {

    id: "eEnterNewPlatformEnv"
},
catalog_nceiling_use_template_event: {

    id: "eUseNewCeilingTemplate",
    params: ["sCeilingType"]
},
propertybar_edit_elevation_event: {

    id: "eFacadeDesign"
},
propertybar_edit_section_event: {

    id: "eSectionDesign"
},
commissionbar_show_xuanpin_event: {

    id: "eCommissionSettleinShow"
},
commissionbar_show_download_commission_event: {

    id: "eCommissionDownloadShow"
},
commissionbar_jumpto_xuanpin_event: {

    id: "eCommissionSettleinClick"
},
commissionbar_jumpto_download_commission_event: {

    id: "eCommissionDownloadClick"
},
newuserguide_NewUserGuide_expose_event: {

    id: "eNewUserGuide_expose"
},
newuserguide_CloseNewUserGuide_event: {

    id: "eCloseNewUserGuide"
},
newuserguide_NewUserGuide_aboutYou_submit_event: {

    id: "eNewUserGuide_aboutYou_submit"
},
newuserguide_NewUserGuide_welcomeGift_get_event: {

    id: "eNewUserGuide_welcomeGift_get"
},
newuserguide_StartNewUserGuide_event: {

    id: "eStartNewUserGuide"
},
newuserguide_NewUserGuide_case_select_event: {

    id: "eNewUserGuide_case_select",
    params: ["content"]
},
teachingability_open_tutorial_pannel_event: {

    id: "openTutorialPannel"
},
teachingability_query_tutorial_event: {

    id: "queryTutorial",
    params: ["query"]
},
teachingability_select_tutorial_event: {

    id: "selectTutorial",
    params: ["tutorial_id"]
},
floorplan_editor_export_click: {

    id: "floorplan_editor_export_click",
    params: ["resource"]
},
floorplan_entry_export_click: {

    id: "floorplan_entry_export_click",
    params: ["resource"]
},
floorplan_with_furniture_entry_export_click: {

    id: "floorplan_with_furniture_entry_export_click",
    params: ["resource"]
},
construction_drawing_contact_sales_click: {

    id: "construction_drawing_contact_sales_click",
    params: ["resource"]
},
construction_drawing_editor_export_click: {

    id: "construction_drawing_editor_export_click",
    params: ["resource"]
},
construction_drawing_entry_export_click: {

    id: "construction_drawing_entry_export_click",
    params: ["resource"]
},
toolbar_clear_click_event: {

    id: "eToolbarClearClick",
    params: ["IF_env"]
},
toolbar_guideline_add_event: {

    id: "eToolbarGuidelineAdd",
    params: ["IF_env"]
},
toolbar_guideline_clear_event: {

    id: "eToolbarClearGuidelineClear",
    params: ["IF_env"]
},
toolbar_ruler_click_event: {

    id: "eDrawEnvDrawRulerClick",
    params: ["IF_env"]
},
catalog_auto_roof_event: {

    id: "eAutoRoof"
},
catalog_manually_draw_roof_event: {

    id: "eManuallyDrawRoof"
},
roof_dialog_layer_choose_event: {

    id: "eRoofDialogLayerChoose",
    params: ["layer"]
},
roof_dialog_layer_close_event: {

    id: "eRoofDialogLayerClose"
},
roof_dialog_layer_enter_event: {

    id: "eRoofDialogLayerEnter"
},
roof_draw_env_draw_line_event: {

    id: "eRoofDrawEnvDrawLine"
},
roof_draw_env_draw_rect_event: {

    id: "eRoofDrawEnvDrawRect"
},
roof_draw_env_switch_floor_cancle_event: {

    id: "eRoofDrawEnvSwitchFloorCancle"
},
roof_draw_env_switch_floor_confirm_event: {

    id: "eRoofDrawEnvSwitchFloorConfirm"
},
roof_draw_env_switch_floor_close_event: {

    id: "eDrawEnvSwitchFloorClose"
},
roof_draw_env_draw_region_count_event: {

    id: "eRoofDrawEnvDrawRegionCount",
    params: ["count"]
},
roof_propertybar_type_choose_event: {

    id: "eRoofPropertybarTypeChoose",
    params: ["IF_env",
        "type"]
},
roof_propertybar_angle_adjust_event: {

    id: "eRoofPropertybarAngleAdjust",
    params: ["IF_env",
        "value"]
},
roof_propertybar_thickness_adjust_event: {

    id: "eRoofPropertybarThicknessAdjust",
    params: ["IF_env",
        "value"]
},
roof_propertybar_offset_adjust_event: {

    id: "eRoofPropertybarOffsetAdjust",
    params: ["IF_env",
        "value"]
},
roof_propertybar_material_event: {

    id: "eRoofPropertybarMaterial",
    params: ["type",
        "materialId",
        "choiceId"]
},
roof_draw_env_generate_roof_event: {

    id: "eRoofDrawEnvGenerateRoof",
    params: ["delete",
        "create"]
},
roof_draw_free_try_event: {

    id: "eRoofDrawFreeTry"
},
roof_draw_buy_membership_event: {

    id: "eRoofDrawBuyMembership"
},
outdoor_enter_draw_env_event: {

    id: "eOutdoorEnterDrawEnv",
    params: ["src"]
},
outdoor_exit_draw_env_event: {

    id: "eOutdoorExitDrawEnv"
},
outdoor_draw_env_add_point_event: {

    id: "eOutdoorDrawEnvAddPoint",
    params: ["src"]
},
outdoor_draw_env_draw_line_event: {

    id: "eOutdoorDrawEnvDrawLine"
},
outdoor_draw_env_draw_rect_event: {

    id: "eOutdoorDrawEnvDrawRect"
},
outdoor_draw_env_draw_regular_event: {

    id: "eOutdoorDrawEnvDrawRegular"
},
outdoor_draw_env_draw_circle_event: {

    id: "eOutdoorDrawEnvDrawCircle"
},
outdoor_draw_env_draw_fillet_event: {

    id: "eOutdoorDrawEnvDrawFillet"
},
outdoor_draw_env_line_to_arc_event: {

    id: "eOutdoorDrawEnvLineToArc"
},
pageheader_open_aida_event: {

    id: "eOpenAida",
    params: ["src"]
},
catalog_place_parametric_stair_event: {

    id: "ePlaceParametricStair"
},
catalog_place_parametric_step_event: {

    id: "ePlaceParametricStep"
},
propertybar_change_parametric_stair_type_event: {

    id: "eChangeParametricStairType",
    params: ["seekId"]
}
}
}
