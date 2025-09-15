define({ 
  actionType:"",
  username:"",
  email:"",
  mobile:"",
  firstname:"",
  lastname:"",
  externalId:"",
  isNotificationCounter : false,
  isAscendingOrder : "true",
  interval : 59,
  timer: 'timer',
  isRenewable : false,
  deviceId : "",
  txMessage: "",
  keyMode: "",
  dcsSelectedValue: "",
  index: "",
  multiLoginStatus: false,
  preShow : function(){
    this.view.postShow = this.postShow;
    this.view.flxLoading.setVisibility(true);
    this.showNewDashboard(); 
    sdkConstants ={};
    sdkConstants.ERROR_PIN_NOT_ENTERED = kony.i18n.getLocalizedString("i18n.hid.mb.activation.enterPin");
    sdkConstants.ENABLED_MSG = kony.i18n.getLocalizedString("i18n.hid.mb.activation.biometricEnabled");
    sdkConstants.DISABLED_MSG = kony.i18n.getLocalizedString("i18n.hid.mb.activation.biometricDisabledUsePin");
    sdkConstants.ENABLE_TEXT = kony.i18n.getLocalizedString("i18n.hid.mb.activation.enable");
    sdkConstants.DISABLE_TEXT = kony.i18n.getLocalizedString("i18n.hid.mb.activation.disable");
    sdkConstants.RENEW_SUCCESS = kony.i18n.getLocalizedString("i18n.hid.mb.activation.profileRenewed");
    sdkConstants.RENEW_FAILURE = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
    sdkConstants.PIN_INCORRECT = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin");	
    sdkConstants.PIN_SUCCESS = kony.i18n.getLocalizedString("i18n.hid.mb.activation.pinUpdateSuccess");
    sdkConstants.BIO_ENABLE_TEXT = kony.i18n.getLocalizedString("i18n.hid.mb.activation.biometricsEnabled");
    sdkConstants.BIO_DISABLE_TEXT = kony.i18n.getLocalizedString("i18n.hid.mb.activation.biometricsDisabled");
    sdkConstants.DELETE_USER_CNF_TXT = kony.i18n.getLocalizedString("i18n.hid.mb.activation.deleteUserProfilePrompt");
    sdkConstants.DELETE_USER_SUCCESS = kony.i18n.getLocalizedString("i18n.hid.mb.activation.profileDeleted");
    sdkConstants.DELETE_USER_FAILURE = kony.i18n.getLocalizedString("i18n.hid.mb.activation.profileDeleteFaile");
    sdkConstants.DELETE_UI_MODE_SHOW_SUCCESS = 1;
    sdkConstants.DELETE_UI_MODE_SHOW_FAILURE = 2;
    sdkConstants.DELETE_UI_MODE_HIDE = 3
    sdkConstants.DELETE_UI_MODE_SHOW_CONSENSUS = 0;
    sdkConstants.ERROR_PWD_MATCH = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.newPinSameAsOld");
    sdkConstants.ERROR_INVALID_PWD_UPD = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.invalidPin");
    sdkConstants.ERROR_INVALID_PIN = kony.i18n.getLocalizedString("i18n.hid.mb.activation.pinEmpty");
    sdkConstants.ERROR_PWD_NOT_ENTERED = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterPin");
    sdkConstants.ERROR_PWD_NOT_MATCH = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.pinMismatch");
    sdkConstants.ERROR_NEW_PWD_NOT_ENTERED = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.enterNewPin");
    sdkConstants.ERROR_CNF_PWD = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.confirmNewPin");
    sdkConstants.ERROR_EML_NOT_MATCH = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.emailMismatch");
    sdkConstants.ERROR_NEW_EML_NOT_ENTERED =kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.enterNewEmail");
    sdkConstants.ERROR_INVALID_EML = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.invalidEmail");
    sdkConstants.ERROR_CNF_EML = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.confirmNewEmail");
    sdkConstants.ERROR_MBL_NOT_MATCH = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.mobileMismatch");
    sdkConstants.ERROR_NEW_MBL_NOT_ENTERED = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.enterNewMobile");
    sdkConstants.ERROR_CNF_MBL = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.confirmNewMobile");
    sdkConstants.ERROR_MBL_WITHOUT_COUNTRYCODE= kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.enterMobileWithCountryCode");
    sdkConstants.ERROR_INVALID_MBL = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.invalidMobile");
    this.view.flxExtraMenus.setVisibility(false);
    this.view.flxFundTransferMain.onTouchStart = this.fundTransfer_onClick;
    this.view.flxTSMenu.onTouchStart = this.fundTransfer_onClick;
    this.view.flxItemPassword.onClick = this.flxPasswordReset;
    this.view.btnPasswordExpiryReset.onClick = this.btnPasswordExpiryReset;
    this.view.flxBiometricMain.onClick = this.biometric_onClick;
    this.view.flxBioMenu.onTouchStart = source =>{
                                      this.closeSlidinMenu();
                                      this.biometric_onClick();};
    this.view.lblBioEnable.onTouchStart = this.biometric_onClick;
    this.view.lblBioDisable.onTouchStart =this.biometric_onClick;
    this.view.MobileApproveSDK.onUpdatePasswordCB = this.onUpdatePasswordCB;
    this.view.cancelLogo.onTouchEnd = this.onCancel_Click;
    this.view.fontCancelLogo.onTouchEnd = this.fontCancelLogo_onTouch;
    this.view.imgSignOut.onTouchEnd = source =>{
        this.multiLoginStatus = false;
        kony.print("ApproveSDK ---> Sign Out multiLoginStatus: " + this.multiLoginStatus);
        this.identityLogout();
    };
    this.view.btnConfirmOk.onClick = this.btnConfirmOk_onClick;
    this.view.btnEnableBioOk.onClick = this.btnEnableBioOk_onClick;
    this.view.btnEnableBioCancel.onClick = this.btnEnableBioCancel_onClick;
//     this.view.btnResetKeyProfileOk.onClick = this.btnResetKeyProfileOk;
    this.view.MobileApproveSDK.bioStatusCallback = this.bioStatusCallback;
    this.view.btnProfileConfirm.onClick = this.btnProfileConfirm;
//    this.view.flxProfileReset.onTouchEnd = this.btnProfileCancel;
    this.view.btnPinConfirm.onClick = this.btnPinConfirm;
    this.view.btnProfileExpiryReset.onClick = this.ProfileExpiryReset;
    this.view.MobileApproveSDK.renewContainerExceptionCB = this.renewContainerExceptionCB;
    this.view.MobileApproveSDK.renewContainerCallback = this.renewContainerCallback;
    this.view.lblNotificationCounter.setVisibility(false);
    this.isNotificationCounter = true;
    this.view.flxBioOpaque.onTouchStart = source => {}; //Do Noting event to stop click Listeners of the widgets back of the componenet;
    this.view.flxPinResetOpaque.onTouchStart = source => {};
    this.view.flxNotificationSuccessOpaque.onTouchStart = source => {};
    this.view.flxDeleteUserOpaque.onTouchEnd = source => {} //Do Nothing
    this.view.flxDashBoardMenu.onTouchEnd = this.showNewDashboard;
    this.view.flxSettingsMenu.onTouchEnd = this.showNewSettings;
    this.view.lblProfileSettings.onTouchEnd = this.showActivationFlow;
    this.view.flxMenuUpdPwd.onTouchEnd = source =>{
                                 this.closeSlidinMenu();
                                 this.flxPasswordReset();};
    this.view.btnUpdPwd.onTouchEnd = this.flxPasswordReset;
    this.view.flxSecureCode.onTouchEnd = source =>{
                                 this.closeSlidinMenu();
                                 this.secureCode_onClick();};
    
    this.view.flxUserManagement.onTouchEnd = source =>{
                                this.closeSlidinMenu();
                                    var sessionId = HidRmsSDKManager.getRMSAppSessionId();
                                    this.view.MobileUserManagement.Username = this.username;
                                    this.view.MobileUserManagement.loadUserManagement(sessionId,this.deviceId,this.username);
                                    this.view.flxDeviceManagement.setVisibility(true)
                                    this.view.forceLayout();
                                };
    this.view.flxFundTransfer.onTouchEnd = source => {
                            let navigateToForm = new kony.mvc.Navigation("frmTransfer");  
                            var navObj = {
                                "username" : this.username,
                                "mode" : "OTP",
                                "isPostLogin": true
                                }
                                navigateToForm.navigate(navObj);
                                };
    this.view.flxScanToPay.onTouchEnd = source => {
                            let networkStatus = this.checkIfNetworkIsAvailable();
                            if(networkStatus === true){
                                let navigateToForm = new kony.mvc.Navigation("frmScanQR");
                                var navObj = {
                                    "username" : this.username,
                                    "mode" : "OTP",
                                    "isPostLogin": true
                                    }
                                    navigateToForm.navigate(navObj);
                                    } else{
                                        this.scannerAlertHandlerUI(this.Constants.ERROR_INTERNET_CONNECTION);
                                        }
                                    };

    this.view.btnSecureCodeConfirmOk.onClick = this.btnSecureCodeConfirmOk_onClick;
    this.view.btnEnableOtpOk.onClick = this.btnEnableOtpOk_onClick;
    this.view.btnEnableOtpCancel.onClick = this.btnEnableOtpCancel_onClick;
    this.view.MobileApproveSDK.secureCodeSuccess = this.secureCodeSuccess;
    this.view.MobileApproveSDK.secureCodeFailure = this.secureCodeFailure;
    this.view.MobileApproveSDK.onLogout = this.logout;
    this.view.MobileApproveSDK.updatePasswordSuccess = this.updatePasswordSuccess;
    this.view.MobileApproveSDK.updatePasswordFailure = this.updatePasswordFailure;
    this.view.tbxOtpEnterPin.onTouchStart = source =>{
                                 this.view.lblEnterPinError.setVisibility(false);};
    this.view.flxSecureCodeOpaque.onTouchStart = source =>{};
    this.view.txtMask.setEnabled(false);
    this.view.btnDeleteUserDone.onClick = source => {
        this.multiLoginStatus = false; 
        this.view.flxDeleteProfile.setVisibility(false);
        this.logout();
    };
    this.view.btnDeleteUserOK.onClick = this.resetUser;
    this.view.btnDeleteUserCancel.onClick = source => this.showDeleteUserPrompt(sdkConstants.DELETE_UI_MODE_HIDE);
    this.view.lblDeleteAccount.onTouchEnd = source => this.showDeleteUserPrompt(sdkConstants.DELETE_UI_MODE_SHOW_CONSENSUS);
    this.view.flxTransferRMS.onTouchStart =  this.flxTransferRMS_onTouchStart;
//     this.showDeleteUserPrompt(sdkConstants.DELETE_UI_MODE_HIDE);
    //renew profile
    this.view.btnOk.onClick = this.btnOkRenewProfile;
    this.view.btnResetKeyProfileOk.onClick = this.btnResetKeyProfileOk_onClick;
    this.view.MobileUserManagement.registeredDeviceBackButtononClick = this.registeredDeviceBackButtononClick;
    this.view.MobileUserManagement.showLoading = this.showLoading;
    this.view.MobileUserManagement.dismissLoading = this.dismissLoading;
    this.view.lblUpdateEmail.onTouchStart = this.updateUserEmail;
    this.view.lblUpdateMobile.onTouchStart = this.updateUserMobile;
    this.view.MobileUserManagement.getAttributesSuccess = this.getAttributesSuccess;
    this.view.MobileUserManagement.getAttributesFailure = this.getAttributesFailure;
    this.view.MobileUserManagement.updateAttributesSuccess = this.updateAttributesSuccess;
    this.view.MobileUserManagement.updateAttributesFailure = this.updateAttributesFailure;
    //this.view.flxMenusAnim.bottom = "-100%" 
    //this.view.flxMore.onTouchEnd = this.showExtraMenus;
    //this.view.flxExtraMenus.onTouchEnd = source => this.showExtraMenus(false);  
    this.view.onDeviceBack = () => {
       if(this.view.flxUpdatePassword.isVisible){
         this.resetUpdatePasswordUI();
         this.view.flxUpdatePassword.setVisibility(false);
       }
       if(this.view.flxUpdateEmail.isVisible){
         this.resetUpdateEmailUI();
         this.view.flxUpdateEmail.setVisibility(false);
       }
       if(this.view.flxUpdateMobile.isVisible){
         this.resetUpdateMobileUI();
         this.view.flxUpdateMobile.setVisibility(false);
       }
    };   
    this.getDefinedExpiryAlert();
    var isEnabled = this.view.MobileApproveSDK.checkBioAvailablityPublic(this.username);
    if(isEnabled){
       this.bioStatus = sdkConstants.ENABLE_TEXT;
       this.toggleBioEnable();
    } else {
       this.bioStatus = sdkConstants.DISABLE_TEXT;
       this.toggleBioDisable();
    }
     //Notification Bell Icon
      this.view.flxNotificationSync.onTouchEnd = this.retrievePendingNotification;
      this.view.ApproveNotificationMobileSDK.onRetrieveNotificationsCallback = this.onRetrieveNotificationsCallback;
      this.view.ApproveNotificationMobileSDK.retrieveTransactionIds(this.username,this.isAscendingOrder=="true");

      this.view.flxAddBene.onTouchStart = this.flxAddBene_onTouchStart;
      this.view.flxScanToApprove.onTouchStart = this.flxScanToApprove_onTouchStart;
      this.view.btnUpdatePIN.onClick = this.updatePIN_onclick;
      this.view.flxMainUpdatePwd.onTouchEnd = source => {
        
      };
      this.view.flxOpaqueUpdatePassword.onTouchEnd = source => {
         if(this.view.flxLoading.isVisible == false){
            this.view.flxUpdatePassword.setVisibility(false);
         }
      }
      this.view.btnUpdateEmail.onClick = this.updateEmail_onClick;
      this.view.flxMainUpdateEmail.onTouchEnd = source => {};
      this.view.flxOpaqueUpdateEmail.onTouchEnd = source => {
         if(this.view.flxLoading.isVisible == false){
            this.resetUpdateEmailUI();
         }
      }
      this.view.btnUpdateMobile.onClick = this.updateMobile_onClick;
      this.view.flxMainUpdateMobile.onTouchEnd = source => {};
      this.view.flxOpaqueUpdateMobile.onTouchEnd = source => {
         if(this.view.flxLoading.isVisible == false){
            this.resetUpdateMobileUI();
         }
      }
      this.view.tbxNewMobileNumber.onTouchStart = source => this.showUpdateMobileError(false);
      this.view.tbxConfirmMobileNumber.onTouchStart = source => this.showUpdateMobileError(false);
      this.view.tbxNewEmail.onTouchStart = source => this.showUpdateEmailError(false);
      this.view.tbxConfirmEmail.onTouchStart = source =>this.showUpdateEmailError(false); 
      this.resetUpdatePasswordUI();
      this.resetUpdateEmailUI();
      this.resetUpdateMobileUI();
      this.view.flxUpdatePassword.setVisibility(false);
    
     //getContainerRenewableDate
    this.isRenewable = this.view.MobileApproveSDK.isContainerRenewalRequired();
    kony.print("ApproveSDK --> isRenewable: "+this.isRenewable);
    this.renewProfile();
    this.searchUser();

    //Direct Client Signature
    this.view.rbtnDCSOption.masterData = [
        ["1", "Login"],
        ["2", "Transaction"]
    ];
    this.view.flxGenerateAuthenticationRequest.setVisibility(true);
    this.view.flxDirectClientSignatureDCS.setVisibility(false);
    this.view.flxDirectClientSignature.setVisibility(false);
    this.view.flxPassword.setVisibility(false);
    this.view.flxLoadingDCS.setVisibility(false);
    this.view.flxDCSAlertUI.setVisibility(false);
    this.view.Demoheader.imgLogo = () => {};
    this.view.Demoheader.imgLogout.onTouchStart = () => {
        this.resetDCSUI();
        this.view.forceLayout();
    };
    this.view.flxDCS.onTouchEnd = () => {
        this.view.flxDirectClientSignature.setVisibility(true),
        this.closeSlidinMenu();
        this.view.forceLayout();
    };
    
    this.view.btnYesDCS.onClick = this.btnYesDCS_onClick;
    this.view.btnNoDCS.onClick = () => {
        this.resetDCSUI();
        this.view.forceLayout();
        };
    this.view.btnSignDCS.onClick = this.btnSignDCS_onClick;
    this.view.btnDiscardDCS.onClick = this.btnDiscardDCS_onClick;
    this.view.btnYesDCSAlert.onClick = () => {
        this.view.flxDirectClientSignature.setVisibility(false);
        this.view.forceLayout();
        };
    this.view.MobileApproveSDK.generateCallbackCB = this.generateEventCallback;
    this.view.MobileApproveSDK.dcsCallbackCB = this.dcsEventCallback;
    this.view.btnSubmitPassword.onClick = this.btnSubmitPassword_onClick;
    this.view.btnYesDCSAlert = this.resetDCSUI;

    //Internet Connectivity Check
    let networkStatus = this.checkIfNetworkIsAvailable();
    if(networkStatus === false){
      this.scannerAlertHandlerUI(this.Constants.ERROR_INTERNET_CONNECTION);
    }

    //Friendly Name
    this.view.tbxFriendlyName.text = this.view.MobileApproveSDK.getContainerFriendlyName();
    this.view.tbxFriendlyName.enable = false;
    this.view.tbxFriendlyName.setFocus(false);
    this.view.imgEdit.setVisibility(true);
    this.view.flxEditNameOkCancel.setVisibility(false);
    this.view.imgEdit.onTouchEnd = this.imgEdit_onTouchEnd;
    this.view.imgEditNameOk.onTouchEnd = this.imgEditNameOk_onTouchEnd;
    this.view.imgEditNameCancel.onTouchEnd = this.imgEditNameCancel_onTouchEnd;
    this.view.MobileApproveSDK.setNameCallbackCB = this.setNameCB;

    //Multi Login
    this.view.flxMultiContainer.onTouchEnd = source =>{
        this.multiLoginStatus = true;
        kony.print("ApproveSDK ---> flxMultiContainer multiLoginStatus: " + this.multiLoginStatus);
        this.identityLogout();
    };
  },
  
  postShow : function() {
    gblAppBackground = true;
    kony.print("ApproveSDK ---> Notification flow is " + gblNotificationFlow);
    this.getDefinedProfileAlertAge();
  },
  
  onNavigate : function(intent){
    if(intent && intent.hasOwnProperty("username")){
      this.username = intent.username;
      this.view.lblCustomerId.text = intent.username;
      this.view.lblMailID.text = `john.doe@gmail.com`;
      this.view.lblInforUsername.text = intent.username;
      if (intent.hasOwnProperty("deviceId")){
        this.deviceId = intent.deviceId;
      }
    }  
  },
  
  showNewDashboard : function(){
    this.view.flxCards.setVisibility(true);
    this.view.flxAccountDetails.setVisibility(true);
    this.view.flxLoginCreds.setVisibility(false);
    this.view.flxBioSettings.setVisibility(false);
  },
  
  showNewSettings : function(){
    this.view.flxCards.setVisibility(false);
    this.view.flxAccountDetails.setVisibility(false);
    this.view.flxLoginCreds.setVisibility(true);
    this.view.flxBioSettings.setVisibility(true);
  },
  showUpdatePINUI : function(visible){
     this.interval = 59;
     this.view.flxUpdatePassword.setVisibility(visible);
     this.view.forceLayout();
  },
  updatePIN_onclick : function(){
    this.showUpdatePINError(false);
    let oldPwd = this.view.tbxCurrentPIN.text;
    let newPwd = this.view.tbxNewPIN.text;
    let cnfPwd = this.view.tbxConfirmUpdPwd.text;
    if(oldPwd == ""){
      let error = sdkConstants.ERROR_PWD_NOT_ENTERED;
      this.showUpdatePINError(true,error);
      return;
    }if(newPwd == ""){
      let error = sdkConstants.ERROR_NEW_PWD_NOT_ENTERED;
      this.showUpdatePINError(true,error);
      return;
    }if(cnfPwd == ""){
      let error = sdkConstants.ERROR_CNF_PWD;
      this.showUpdatePINError(true,error);
      return;
    }
    if(newPwd !== cnfPwd){
      this.showUpdatePINError(true,sdkConstants.ERROR_PWD_NOT_MATCH);
      return;
    }
    this.view.flxLoading.setVisibility(true);
    this.view.MobileApproveSDK.updatePassword(oldPwd,newPwd);
  },
  updatePasswordSuccess : function(){
     this.view.flxMainUpdatePwd.setVisibility(false);
     this.view.flxUpdatePwdSuccess.setVisibility(true);
     this.view.flxLoading.setVisibility(false);
     this.view.forceLayout();
     let randomTimer = Math.floor(Math.random()*1000);
     this.timer = `timer${randomTimer}`;
     kony.timer.schedule(timer,()=> this.showUpdatePINUI(false),2,false);
  },
  
  updatePasswordFailure : function(exception,message){
     if(exception == "AuthenticationException"){
       message = kony.i18n.getLocalizedString("i18n.hid.mb.approveNotification.incorrectPin");
     }
     this.showUpdatePINError(true,message);
     this.view.flxLoading.setVisibility(false);
  },
  showUpdatePINError : function(visible,msg = ""){
    this.view.lblErrorPasswordPR.text  = msg;
    this.view.flxErrorPwdPR.setVisibility(visible);
    this.view.forceLayout();
  },
  
  resetUpdatePasswordUI : function(){
    this.view.tbxCurrentPIN.text = "";
    this.view.tbxNewPIN.text = "";
    this.view.tbxConfirmUpdPwd.text = "";
    this.showUpdatePINError(false);
    this.view.flxMainUpdatePwd.setVisibility(true);
    this.view.flxUpdatePwdSuccess.setVisibility(false);
  },
  
  showActivationFlow : function(){
    var frmStart = new kony.mvc.Navigation("frmStart");
    var navObj = {
      "ActivationFlow" : true
    }
    frmStart.navigate(navObj);
  },
  showQRFlow : function(){
    var frmStart = new kony.mvc.Navigation("frmStart");
    var navObj = {
      "QRFlow" : true
    }
    frmStart.navigate(navObj);
  },
  onCancel_Click : function(){
    this.view.flxPasswordExpiryAlert.setVisibility(false);
  },
  fontCancelLogo_onTouch : function(){
    this.view.flxProfileExpiryAlert.setVisibility(false);
  },
  
  ProfileExpiryReset : function(){
    kony.print("ApproveSDKWrapper ProfileExpiryReset");
    this.view.tbxProfileEnterPin.text = "";	
    this.view.flxProfileReset.setVisibility(true);    
    this.view.flxProfileResetOpaque.setVisibility(true);    
    this.view.flxResetProfile.setVisibility(true);
  },
  
  btnProfileConfirm : function(){
    this.view.flxProfileReset.setVisibility(false);
    this.view.flxProfileResetOpaque.setVisibility(false);
    this.view.flxProfileResetConfirmation.setVisibility(false);
  },
  
  btnPinConfirm : function(){
    this.view.flxPinReset.setVisibility(false);
  },
  
  //renew profile
  renewProfile : function(){
//     this.isRenewable = true;
//     alert(this.isRenewable);
    if(this.isRenewable === true){
      //renew container
      this.view.flxRenewDialogBox.setVisibility(true);
    }
    this.view.forceLayout();
  },
  
   //renew profile
  btnOkRenewProfile : function(){
    this.view.flxRenewDialogBox.setVisibility(false);
    this.view.flxLoading.setVisibility(true);
    this.view.MobileApproveSDK.renewContainer("",this.username);
//     this.view.flxProfileReset.setVisibility(true);
  },
  
  renewContainerCallback : function(){
//     alert("renewContainerCallback");
    kony.print("HIDApproveSDK --> Inside renewContainerCallback ");
    this.view.lblProfileError.text =""
    this.view.lblProfileError.setVisibility(false);
    this.view.tbxProfileEnterPin.text = "";
    this.view.flxResetProfile.setVisibility(true);
    this.view.flxProfileExpiryAlert.setVisibility(true);
    this.view.flxProfileReset.setVisibility(true);
    this.view.flxLoading.setVisibility(false);
    this.view.forceLayout();
  },
  
  renewContainerExceptionCB : function(tag, message){
    kony.print("tags "+ tag + " message "+ message);
    
    this.view.flxResetProfile.setVisibility(false);
    if(message === "success"){    
      this.view.lblProfileResetConfirmation.text = sdkConstants.RENEW_SUCCESS;
      this.view.flxProfileResetConfirmation.setVisibility(true);
      this.view.flxProfileReset.setVisibility(true);
      this.view.lblProfileError.setVisibility(false);
      this.view.flxProfileExpiryAlert.setVisibility(false);      
    } else if(tag === "AuthenticationException"){
      this.view.lblProfileError.text = sdkConstants.PIN_INCORRECT;
      this.view.lblProfileError.setVisibility(true);
      this.view.tbxProfileEnterPin.text = "";
      this.view.flxResetProfile.setVisibility(true);
      this.view.flxProfileExpiryAlert.setVisibility(true);
      this.view.flxProfileReset.setVisibility(true);
    } else {      
      if(this.view.flxProfileReset.isVisible){
        this.view.lblProfileError.text = sdkConstants.RENEW_FAILURE;
        this.view.tbxProfileEnterPin.text = "";
        this.view.flxResetProfile.setVisibility(true);
        this.view.lblProfileError.setVisibility(true);       
      } else {
        this.view.lblProfileError.text =""
        this.view.lblProfileError.setVisibility(false);
        this.view.tbxProfileEnterPin.text = "";
        this.view.flxResetProfile.setVisibility(true);
        this.view.flxProfileExpiryAlert.setVisibility(true);
        this.view.flxProfileReset.setVisibility(true);
      }
    }
    this.view.flxLoading.setVisibility(false);
    this.view.forceLayout();
  },
  
    getDefinedProfileAlertAge : function(){
// Get an instance of SDK
    var client = kony.sdk.getCurrentInstance();
    var configurationSvc = client.getConfigurationService();
    configurationSvc.getAllClientAppProperties(response => {
      this.isAscendingOrder = response.HID_TRANSACTIONS_IS_ASCENDING_ORDER || "true";
      this.getKeyProfileAge(response.HID_KEY_EXPIRY_ALERT);
    }, error => {
      kony.print(" Failed to retrieve client key value pairs: " + JSON.stringify(error));
      this.getKeyProfileAge(0);
    });
  },

  getKeyProfileAge : function(definedKeyAlertDays){
    let value = this.view.MobileApproveSDK.getKeyProfileAge(this.username);
    kony.print("ApproveSDKWrapper Key Profile Age "+value + " Defined Key Alert "+definedKeyAlertDays);
    if( value < 0){
      this.view.flxProfileExpiryAlert.setVisibility(false);  
    }
    else if (value <= definedKeyAlertDays){
      let str = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.profileExpiry");
      str = str.replace("$value", value);
      this.view.lblProfileExpiryAlert.text = str;
      this.view.lblProfileExpiryAlert.setVisibility(true);
      this.view.flxProfileExpiryAlert.setVisibility(true);
    } else {
      this.view.flxProfileExpiryAlert.setVisibility(false);      
    }
  },

  btnProfileCancel : function(){
    this.view.flxProfileReset.setVisibility(false);    
    this.view.flxProfileResetOpaque.setVisibility(false);
    this.view.flxResetProfile.setVisibility(false);
    this.view.tbxProfileEnterPin.text = ""; 
    this.view.lblProfileError.text = "";
  },  
  
  btnResetKeyProfileOk_onClick : function(){
    var pin = this.view.tbxProfileEnterPin.text;
    if(!pin || pin ===""){
      this.view.lblProfileError.text = sdkConstants.ERROR_PIN_NOT_ENTERED;
      this.view.tbxProfileEnterPin.text = "";
      this.view.lblProfileError.setVisibility(true);
      this.view.flxResetProfile.setVisibility(true);
      this.view.flxProfileReset.setVisibility(true);   
      this.getDefinedProfileAlertAge();
      return;
    } else {
      this.view.flxLoading.setVisibility(true);
      this.view.MobileApproveSDK.renewContainer(pin,this.username);
    }
  },
  
  getDefinedExpiryAlert : function(){
// Get an instance of SDK
    var client = kony.sdk.getCurrentInstance();
    var configurationSvc = client.getConfigurationService();
    configurationSvc.getAllClientAppProperties(response => {
      kony.print("ApproveSDKWrapper response " + response.HID_PIN_EXPIRY_DAYS );
      this.checkExpiryDays(response.HID_PIN_EXPIRY_DAYS);
    }, error => {
      kony.print(" Failed to retrieve client key value pairs: " + JSON.stringify(error));
      this.checkExpiryDays(0);
    });
    
  },
  
  checkExpiryDays : function(definedExpiryDays){
    this.expiryDays = this.view.MobileApproveSDK.getPinRemainingDays(this.username);
    kony.print("ApproveSDK ---> expiry Days is: " + this.expiryDays);
    if(this.expiryDays <= definedExpiryDays){
      let str = kony.i18n.getLocalizedString("i18n.hid.mb.activation.pinExpiryNotice");
      str = str.replace("$expiryDays", this.expiryDays);
      this.view.lblPasswordExpiryAlert.text = str;
      this.view.flxPasswordExpiryAlert.setVisibility(true);
    }else {
      this.view.flxPasswordExpiryAlert.setVisibility(false);
    }      
  },  

  fundTransfer_onClick: function(){
    var frmAccounts = new kony.mvc.Navigation("frmTransfer");
    var username=this.username;
    var navObj = {
      "username" : username,
      "mode": "TRANSACT"
    };
    frmAccounts.navigate(navObj);
  },
  
  flxTransferRMS_onTouchStart : function(){
    var frmAccounts = new kony.mvc.Navigation("frmTransfer");
    var username=this.username;
    var navObj = {
      "username" : username,
      "mode": "TRANSACT",
      "isRMS" : true
    };
    frmAccounts.navigate(navObj);
  },

  registeredDeviceBackButtononClick : function(){
    this.view.flxDeviceManagement.setVisibility(false);
    this.view.forceLayout();
  },

  logout : function(){
    kony.print("ApproveSDK ---> logout multiLoginStatus: " + this.multiLoginStatus);
    if(this.multiLoginStatus){
        let navigateToForm = new kony.mvc.Navigation("frmStart");
        navigateToForm.navigate({"multiLoginStatus": this.multiLoginStatus});
        return;
    }else{
        var username = this.username;
        let flowString = this.view.MobileApproveSDK.getLoginFLowPublic();
        kony.print("ApproveSDK ---> logout flowString: " + flowString);
        let contentArray = flowString.split(",");
        let flow = contentArray[0];
        kony.print("ApproveSDK ---> logout flow: " + flow);
        if(flow === "SingleLogin"){
            this.username = contentArray[1];
            username = this.username;
            let intent = {username}
            var frmAccounts = new kony.mvc.Navigation("frmPreLoginDashboard");
            frmAccounts.navigate(intent);
        }else if (flow === "MultiLogin"){
            let intent = {username}
            var frmAccounts = new kony.mvc.Navigation("frmStart");
            frmAccounts.navigate(intent);
        }else{
            // let intent = {username}
            var frmAccounts = new kony.mvc.Navigation("frmStart");
            frmAccounts.navigate();
        }
        
    }
  },
  
  identityLogout : function(){
    kony.print("RMS => username :"+this.username);
    this.view.flxLoading.setVisibility(true);
    this.view.MobileApproveSDK.logout(this.username);  
  },
  
  flxPasswordReset : function(){
//     this.view.onDeviceBack = () => {
//       this.view.flxMobileApproveSDK.setVisibility(false);
//     };
//     this.view.flxMobileApproveSDK.setVisibility(true);
//     this.view.MobileApproveSDK.changeUIMode("UpdatePassword");
     this.resetUpdatePasswordUI();
     this.showUpdatePINUI(true);

  },

  btnPasswordExpiryReset : function(){
    this.view.onDeviceBack = () => {
      this.view.flxMobileApproveSDK.setVisibility(false);
    };
    this.view.flxMobileApproveSDK.setVisibility(true);
    this.view.MobileApproveSDK.changeUIMode("UpdatePassword");    
  },  

  onUpdatePasswordCB: function(response){
//     this.checkExpiryDays(0);
    if(response === "success"){
      this.view.flxMobileApproveSDK.setVisibility(false);
      this.view.lblPinResetConfirmation.text = sdkConstants.PIN_SUCCESS;
      this.view.flxPinReset.setVisibility(true);
      this.flxPasswordExpiryAlert.setVisibility(false);
    } else if(response === "error") {
      this.view.onDeviceBack = () => {
        this.view.flxMobileApproveSDK.setVisibility(false);
      };

    } else if(response === "invalidPassword"){ 
      this.view.onDeviceBack = () => {
        this.view.flxMobileApproveSDK.setVisibility(false);
      };
    } else {
      this.view.onDeviceBack = () => {
        this.view.flxMobileApproveSDK.setVisibility(false);
      };
    }
    this.view.forceLayout();
  },
  
  biometric_onClick: function(){
    var status = this.view.lblBioMenu.text;
    var isEnabled = this.view.MobileApproveSDK.checkBioAvailablityPublic(this.username);
    kony.print("ApproveSDK ---> status: " + status);
    kony.print("ApproveSDK ---> current status: " + isEnabled);
    if(status == sdkConstants.ENABLE_TEXT && !isEnabled){
      this.view.flxBiometric.setVisibility(true);
      this.view.flxEnableBiometric.setVisibility(true);
    }else{
      this.view.flxBiometric.setVisibility(true);
      this.view.MobileApproveSDK.setBioStatusToDisable(this.username);
      this.view.lblBiometricConfirmation.text = sdkConstants.DISABLED_MSG;
      this.view.flxBiometricConfirmation.setVisibility(true);
     // this.view.flxEnableBiometric.setVisibility(true);
      this.bioStatus = sdkConstants.ENABLE_TEXT;
    }
  },

  btnConfirmOk_onClick : function(){
    //this.view.flxBioOpaque.setVisibility(false);
    this.view.flxBiometric.setVisibility(false);
    this.view.flxEnableBiometric.setVisibility(false);
    this.view.flxBiometricConfirmation.setVisibility(false);
    var status = this.view.MobileApproveSDK.checkBioAvailablityPublic(this.username);
    kony.print("ApproveSDK ---> Device biometric status: "+status);
    if(status){
      this.toggleBioEnable();
      this.bioStatus = sdkConstants.ENABLE_TEXT;
    } else {
      this.toggleBioDisable();
      this.bioStatus = sdkConstants.DISABLE_TEXT;
    }
  },
  
  toggleBioEnable : function(){
    this.view.lblBioStatus.text = sdkConstants.BIO_ENABLE_TEXT;
    this.view.imgBioEnabled.setVisibility(true);
    this.view.imgBioDisabled.setVisibility(false);
    this.view.lblBioEnable.setVisibility(false);
    this.view.lblBioDisable.setVisibility(true);
    this.view.lblBioMenu.text = sdkConstants.DISABLE_TEXT;
  },

  toggleBioDisable : function(){
    this.view.lblBioStatus.text = sdkConstants.BIO_DISABLE_TEXT;
    this.view.imgBioEnabled.setVisibility(false);
    this.view.imgBioDisabled.setVisibility(true);
    this.view.lblBioEnable.setVisibility(true);
    this.view.lblBioDisable.setVisibility(false);
    this.view.lblBioMenu.text = sdkConstants.ENABLE_TEXT;
  },
  btnEnableBioCancel_onClick : function(){
    this.view.flxBiometric.setVisibility(false);
    this.view.flxEnableBiometric.setVisibility(false);
    this.view.tbxEnterPin.text = "";
  },

  btnEnableBioOk_onClick : function(){
    let pin = this.view.tbxEnterPin.text;
    if(!pin || pin ===""){
      this.view.lblBiometricConfirmation.text = sdkConstants.ERROR_PIN_NOT_ENTERED; 
      this.view.flxBiometricConfirmation.setVisibility(true);
      this.view.flxEnableBiometric.setVisibility(false);
      this.view.tbxEnterPin.text = "";
      return;
    }
    this.view.MobileApproveSDK.setBioStatusToEnable(pin,this.username);
    this.view.tbxEnterPin.text = "";
  },

  bioStatusCallback : function(isEnabled,message){
    if(isEnabled){
      this.view.lblBiometricConfirmation.text = sdkConstants.ENABLED_MSG;
      this.view.flxBiometricConfirmation.setVisibility(true);
      this.view.flxEnableBiometric.setVisibility(false);
      this.bioStatus = sdkConstants.DISABLE_TEXT;
    }else{
      let str = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.biometricNotEnabled");
      str = str.replace("${message}", message);
      this.view.lblBiometricConfirmation.text = `Biometric has not been enabled as ${message}`;
      this.view.flxBiometricConfirmation.setVisibility(true);
      this.view.flxEnableBiometric.setVisibility(false);
      this.bioStatus = sdkConstants.ENABLE_TEXT;
    }
  },

  retrievePendingNotification: function(){
    kony.print("ApproveSDK --> Inside retrievePendingNotification"); 
    kony.print("ApproveSDK --> isAscendingOrder"+this.isAscendingOrder);
    this.view.flxLoading.setVisibility(true);
    this.view.ApproveNotificationMobileSDK.retrieveTransactionIds(this.username, this.isAscendingOrder == "true");
  },
  
  recursiveNotificationUpdater : function(transactionIds){
    kony.print("ApproveSDK --> Inside recursiveNotificationUpdater");
    if(transactionIds.length == 0 ){
      this.view.flxNotificationComponent.setVisibility(false);
      this.view.lblNotificationCounter.setVisibility(false);
      return 0;
    }
    var transactionId = transactionIds.pop();
    kony.print("ApproveSDK --> transactionId :"+transactionId);
    this.view.ApproveNotificationMobileSDK.setVisibility(true);
    this.view.flxNotificationComponent.setVisibility(true);
    this.view.forceLayout();
    kony.print(`ApproveSDK --> recursiveNotificationUpdater ApproveNotification isVisible: ${this.view.ApproveNotificationMobileSDK.isVisible}`);
    this.view.ApproveNotificationMobileSDK.transactionID = transactionId;
    this.view.ApproveNotificationMobileSDK.onCompletion = (statusRegistered) => {
        kony.print("ApproveSDK --> statusRegistered : "+statusRegistered);
        this.view.flxNotificationComponent.setVisibility(false);
        // statusRegistered = (statusRegistered==="accept")?"Approved":"Denied";
        const statusMap = {
                accept: "Approved",
                deny: "Denied",
                report: "Reported",
                cancel: "Cancelled",
                suspicious: "Suspicious"
            };
        const finalStatus = statusMap[statusRegistered] || "Unknown";
        this.view.lblNotificationSuccess.text = `Transaction ${finalStatus}`;
        this.view.flxNotificationSuccess.setVisibility(true);
        this.view.lblNotificationCounter.text = `${parseInt(transactionIds.length)}`;
        this.view.forceLayout();
        this.view.btnNotificationConfirmOk.onClick = source => {
        kony.print("ApproveSDK-->  btnNotificationConfirmOk clicked");
        this.view.flxNotificationSuccess.setVisibility(false);
        this.recursiveNotificationUpdater(transactionIds);
        this.view.forceLayout();
      };      
    };
    kony.print("ApproveSDK--> Before Show Authentication");
//     this.view.ApproveNotificationMobileSDK.setVisbility(true);
    this.view.ApproveNotificationMobileSDK.showAuthentication();
  },

  onRetrieveNotificationsCallback : function(message,transactionIds){
    kony.print("ApproveSDK --> Inside onRetrieveNotificationsCallback");
    if(message === "success")
    {
      if(this.isNotificationCounter){
        this.view.lblNotificationCounter.setVisibility(true);
        this.view.lblNotificationCounter.text = `${parseInt(transactionIds.length)}`;
        this.isNotificationCounter = false;
      }
      else
        this.recursiveNotificationUpdater(transactionIds);
    }
    if(message === "failure")
    {
      if(this.isNotificationCounter){
        this.view.lblNotificationCounter.setVisibility(false);
        this.isNotificationCounter = false;
      }
    }
    this.view.flxLoading.setVisibility(false);
    this.view.forceLayout();
    
  },

  showExtraMenus : function(visible=true){
    kony.print("ApproveSDK ---> Event Triggered");
    if(visible){
       this.view.flxExtraMenus.setVisibility(true);
       this.view.forceLayout();
    } 
    //this.view.flxExtraMenus.isVisible = true;
    var bottom = visible ? "-5%" : "-100%";
    this.view.flxExtraMenus.animate(
      kony.ui.createAnimation({
        "100": {
          "bottom": bottom,
          "stepConfig": {
            "timingFunction": kony.anim.EASE
          }
        }
      }), {
        "delay": 0,
        "iterationCount": 1,
        "fillMode": kony.anim.FILL_MODE_FORWARDS,
        "duration": 0.5
      }, {
        "animationEnd": ()=>{}
      });
    if(!visible){
       this.view.flxExtraMenus.setVisibility(false);
       this.view.forceLayout();
    }
  },

showLoading : function(){
    this.view.flxLoading.setVisibility(true);
    this.view.forceLayout();
  },   
dismissLoading : function(){
    this.view.flxLoading.setVisibility(false);
    this.view.forceLayout();
  },
  
  closeSlidinMenu : function(){
     this.view.flxExtraMenus.setVisibility(false);
     this.view.flxMenusAnim.bottom = "-100";
  },
  resetUser : function(){
    this.showDeleteUserPrompt(sdkConstants.DELETE_UI_MODE_HIDE);
    this.view.flxLoading.setVisibility(true);
    var serviceName = "ResetUserOrch";
    var operationName = "reset";
    var integrationSvc = KNYMobileFabric.getIntegrationService(serviceName);
    var params = {
      "username": this.username
    };
    integrationSvc.invokeOperation(operationName, {}, params, success => {
      this.deleteContainer();
    }, error => {
      if(error.opstatus_CreateUser == 0 && error.opstatus_AddActivationCodeAuthenticator == 0){
        this.deleteContainer();
      }else{
        this.view.flxLoading.setVisibility(false);
        alert("failure");
      }
    });
  },
  searchUser: function(){
    this.view.flxLoading.setVisibility(true);
    var serviceName = "HIDUserAttributes";
    var operationName = "SearchUserAttributes";
    var integrationSvc = KNYMobileFabric.getIntegrationService(serviceName);
    var params = {
      "username": this.username
    };
    integrationSvc.invokeOperation(operationName, {}, params, success => {
        this.view.flxLoading.setVisibility(false);
        this.email = success.email;
        this.mobile = "+"+success.phoneNumber;
        this.updateUserInfo(this.email,this.mobile);
    }, error => {
        this.view.flxLoading.setVisibility(false);
        alert("Error occured: "+JSON.stringify(error));
    });
  },
  updateUserInfo: function(email="",mobile=""){
    if(email!="" || email!=undefined){
        this.view.lblMailID.text = email;
    } 
    if(mobile!="" || mobile!=undefined){
        this.view.lblMobile.text = mobile;
    }
  },
  updateUserEmail : function(){
    this.view.flxUpdateEmail.setVisibility(true);
    this.view.forceLayout();
  },
  updateEmail_onClick : function(){
    let newEmail = this.view.tbxNewEmail.text.trim();
    let confirmEmail = this.view.tbxConfirmEmail.text.trim();

    if(newEmail == ""){
      this.view.lblErrorUpdateEmail.text = sdkConstants.ERROR_NEW_EML_NOT_ENTERED;
      this.view.flxErrorEmail.setVisibility(true);
      return;
    }if(confirmEmail == ""){
      this.view.lblErrorUpdateEmail.text = sdkConstants.ERROR_CNF_EML;
      this.view.flxErrorEmail.setVisibility(true);
      return;
    }

    let emailRegex = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Validate email format
    if (!emailRegex.test(newEmail)) {
        this.view.lblErrorUpdateEmail.text = sdkConstants.ERROR_INVALID_EML;
        this.view.flxErrorEmail.setVisibility(true);
        return;
    }
    if(newEmail !== confirmEmail){
        this.view.lblErrorUpdateEmail.text = sdkConstants.ERROR_EML_NOT_MATCH;
        this.view.flxErrorEmail.setVisibility(true);
        return;
    }
    this.actionType = "update_email";
    this.email = newEmail;
    this.view.flxLoading.setVisibility(true);
    this.view.flxDeviceManagement.setVisibility(true);
    this.view.flxUpdateEmail.setVisibility(false);
    this.view.MobileUserManagement.getUserAttributes(this.username,this.actionType);  
  },
  updateUserMobile : function(){
    this.view.flxUpdateMobile.setVisibility(true);
    this.view.forceLayout();
  },
  updateMobile_onClick : function(){
    let newMobile = this.view.tbxNewMobileNumber.text.trim();
    let confirmMobile = this.view.tbxConfirmMobileNumber.text.trim();

    if(newMobile == ""){
      this.view.lblErrorUpdateMobile.text = sdkConstants.ERROR_NEW_MBL_NOT_ENTERED;
      this.view.flxErrorMobile.setVisibility(true);
      return;
    }if(confirmMobile == ""){
      this.view.lblErrorUpdateMobile.text = sdkConstants.ERROR_CNF_MBL;
      this.view.flxErrorMobile.setVisibility(true);
      return;
    }

    let mobileRegex = /^[1-9]\d{6,14}$/;

    // Validate mobile format
    if (!mobileRegex.test(newMobile)) {
        this.view.lblErrorUpdateMobile.text = sdkConstants.ERROR_INVALID_MBL;
        this.view.flxErrorMobile.setVisibility(true);
        return;
    }
    if(newMobile !== confirmMobile){
        this.view.lblErrorUpdateMobile.text = sdkConstants.ERROR_MBL_NOT_MATCH;
        this.view.flxErrorMobile.setVisibility(true);
        return;
    }
    if(!this.hasCountryCode(newMobile)){
        this.view.lblErrorUpdateMobile.text = sdkConstants.ERROR_MBL_WITHOUT_COUNTRYCODE;
        this.view.flxErrorMobile.setVisibility(true);
        return;
    }
    this.actionType = "update_mobile";
    this.mobile = newMobile.replace(/[+\s-]/g, '');
    this.view.flxLoading.setVisibility(true);
    this.view.flxDeviceManagement.setVisibility(true);
    this.view.flxUpdateMobile.setVisibility(false);
    this.view.MobileUserManagement.getUserAttributes(this.username,this.actionType);  
  },
  getAttributesSuccess : function(response){
    let isRMSEnabled = this.view.MobileUserManagement.isRMSEnabled;
    if(this.actionType === "update_email"){
        this.username = response.username;
        this.mobile = response.mobile;
        this.firstname = response.firstname;
        this.lastname = response.lastname;
        this.externalId = response.externalId;        
    } else if(this.actionType === "update_mobile"){
        this.username = response.username;
        this.email = response.email;
        this.firstname = response.firstname;
        this.lastname = response.lastname;
        this.externalId = response.externalId;
    } 
    if(isRMSEnabled){
        var sessionId = HidRmsSDKManager.getRMSAppSessionId();
        this.view.MobileUserManagement.updateAttributes(this.username,this.email,this.mobile,
        this.firstname,this.lastname,this.externalId,this.actionType,sessionId);
    } else{
        this.view.MobileUserManagement.updateAttributes(this.username,this.email,this.mobile,
        this.firstname,this.lastname,this.externalId,this.actionType);
    } 
  },
  getAttributesFailure : function(error){
    this.resetUpdateEmailUI();
    this.resetUpdateMobileUI();
    this.view.flxLoading.setVisibility(false);
    this.view.flxDeviceManagement.setVisibility(false);
    kony.priny("Error in getAttributesFailure: "+JSON.stringify(error));
  },
  updateAttributesSuccess : function(response){
    if(this.actionType === "update_email"){
        this.resetUpdateEmailUI();
    } else if(this.actionType === "update_mobile"){       
        this.resetUpdateMobileUI();        
    }
    this.view.flxDeviceManagement.setVisibility(false);
    this.searchUser();
  },
  updateAttributesFailure : function(error){
    this.resetUpdateEmailUI();
    this.resetUpdateMobileUI();
    this.view.flxLoading.setVisibility(false);
    this.view.flxDeviceManagement.setVisibility(false);
    kony.print("Error in updateAttributesFailure: "+JSON.stringify(error));
  },
  hasCountryCode : function(input) {
    const cleaned = input.replace(/[\s-]/g, '');
    return cleaned;
  },
  resetUpdateEmailUI : function(){
    this.view.tbxNewEmail.text = "";
    this.view.tbxConfirmEmail.text = "";
    this.showUpdateEmailError(false);
    this.view.flxUpdateEmail.setVisibility(false);
  },
  resetUpdateMobileUI : function(){
    this.view.tbxNewMobileNumber.text = "";
    this.view.tbxConfirmMobileNumber.text = "";
    this.showUpdateMobileError(false);
    this.view.flxUpdateMobile.setVisibility(false);
  },

  showUpdateEmailError : function(visible,msg = ""){
    this.view.lblErrorUpdateEmail.text = msg;
    this.view.flxErrorEmail.setVisibility(visible);
    this.view.forceLayout();
  },
  showUpdateMobileError : function(visible,msg = ""){
    this.view.lblErrorUpdateMobile.text = msg;
    this.view.flxErrorMobile.setVisibility(visible);
    this.view.forceLayout();
  },
  deleteContainer : function(){
    let status = this.view.MobileApproveSDK.deleteUserProfile(this.username);
    var mode = status ? sdkConstants.DELETE_UI_MODE_SHOW_SUCCESS : sdkConstants.DELETE_UI_MODE_SHOW_FAILURE;
     this.view.flxLoading.setVisibility(false);
    this.showDeleteUserPrompt(mode)
  },
  showDeleteUserPrompt : function(mode=sdkConstants.DELETE_UI_MODE_HIDE){
    var config = {};
    config.consensesTxt = sdkConstants.DELETE_USER_CNF_TXT;
    config.succesMsg = sdkConstants.DELETE_USER_SUCCESS;
    switch(mode){
      case sdkConstants.DELETE_UI_MODE_SHOW_CONSENSUS: 
        //Show Consensus Prompt
        config.cnf = false;
        config.consenses = true;
        config.main = true;
        break;
      case sdkConstants.DELETE_UI_MODE_SHOW_SUCCESS:
        //Show Confirmation prompt for Success
        config.cnf = true;
        config.consenses = false;
        config.main = true;
        break;
      case sdkConstants.DELETE_USER_FAILURE:
        //Show Confirmation prompt for Failure
        config.cnf = true;
        config.consenses = false;
        config.main = true;
        config.succesMsg = sdkConstants.DELETE_USER_FAILURE;
        break;
      case sdkConstants.DELETE_UI_MODE_HIDE:
        //Dismiss Prompt;
        config.cnf = false;
        config.consenses = false;
        config.main = false;
        break;
      default:
        config.cnf = false;
        config.consenses = false;
        config.main = false;
    }
       this.view.flxDeleteUserConfirmation.setVisibility(config.cnf);
       this.view.flxDeleteUserConsensus.setVisibility(config.consenses);
       this.view.flxDeleteProfile.setVisibility(config.main);
       this.view.lblDeleteCNF.text = config.succesMsg; 
       this.view.lblDeleteConsenses.text = config.consensesTxt;
       this.view.forceLayout();
  },
  flxAddBene_onTouchStart : function(){
    var frmAccounts = new kony.mvc.Navigation("frmAddBene");
    var username=this.username;
    var navObj = {
      username
    };
    frmAccounts.navigate(navObj);
  },
  isAndroid : function(){
      var deviceInfo = kony.os.deviceInfo();                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
    },
  secureCode_onClick : function(){
    kony.print("ApproveSDK --> Inside secureCode_onClick");
    this.view.flxSecureCodePin.setVisibility(true);
    this.view.flxEnableSecureCode.setVisibility(true);
    this.view.MobileApproveSDK.getSecureCode("",this.username);
  },
  btnEnableOtpCancel_onClick : function(){
    this.view.flxSecureCodePin.setVisibility(false);
    this.view.flxEnableSecureCode.setVisibility(false);
    this.view.tbxOtpEnterPin.text = "";
  },
  btnSecureCodeConfirmOk_onClick : function(){
    this.resetSecureCodeUI();
  },
  btnEnableOtpOk_onClick : function(){
    let pin = this.view.tbxOtpEnterPin.text;
    if(!pin || pin ===""){
      this.view.lblEnterPinError.setVisibility(true);
      this.view.lblEnterPinError.text = sdkConstants.ERROR_PIN_NOT_ENTERED; 
       this.view.tbxOtpEnterPin.text = "";
      return;
    }
    this.view.flxLoading.setVisibility(true);
    this.view.tbxOtpEnterPin.text = "";
    this.view.MobileApproveSDK.getSecureCode(pin,this.username);
  },
  secureCodeSuccess : function(otp){
    kony.print("ApproveSDK --> Inside secureCodeSuccess");
    this.view.lblSecureCodeText.text = otp;
    this.view.lblEnterPinError.setVisibility(false);
    this.view.flxSecureCodeConfirmation.setVisibility(true);
    this.view.flxLoading.setVisibility(false);
    let randomTimer = Math.floor(Math.random()*1000);
    this.timer = `timer${randomTimer}`;
    kony.timer.schedule(this.timer,()=> this.timerFun(this.interval--), 1, true);
    this.view.flxEnableSecureCode.setVisibility(false);
  },
  secureCodeFailure : function(exceptionType,message){
    kony.print(`ApproveSDK --> Inside secureCodeFailure with exceptionType: ${exceptionType} and message: ${message}`);
    this.view.flxLoading.setVisibility(false);
    if( exceptionType == "AuthenticationException"  || exceptionType == "InvalidPasswordException"){
        this.view.lblEnterPinError.setVisibility(true);
        // this.view.lblEnterPinError.text= sdkConstants.PIN_INCORRECT;
        //To check the Pin Attempts
        if (message.includes("LAST TRY")) {
            kony.print("ApproveSDK --> Inside secureCodeFailure LAST TRY detected.");
            this.view.lblEnterPinError.text = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.incorrectPinLastTry");
        } else {
            var pinAttempt = message.match(/\b(\d+)\b/);
            if (pinAttempt && pinAttempt[1]) {
                var number = parseInt(pinAttempt[1]);
                kony.print("ApproveSDK --> Inside secureCodeFailure PinAttempt Number found: " + number);
                let str = kony.i18n.getLocalizedString("i18n.hid.mb.usermanagement.incorrectPinAttemptsLeft");
                str = str.replace("${number}", number);
                this.view.lblEnterPinError.text = str;
            } else {
                kony.print("ApproveSDK --> Inside secureCodeFailure No number or LAST TRY found in the string.");
                this.view.lblEnterPinError.text = sdkConstants.PIN_INCORRECT;
            }
        }
        kony.print("ApproveSDK ---> Authentication Exception")
        this.view.forceLayout();
      }
    if(exceptionType == "PasswordExpiredException"){
      kony.print(`ApproveSDK --> Inside secureCodeFailure PasswordExpiredException`);
        this.passwordExpire_atlogin = true;
        this.resetPassword = "true";
        this.view.flxSecureCodePin.setVisibility(false);
        this.view.flxMobileApproveSDK.setVisibility(true);
        this.view.MobileApproveSDK.changeUIMode("UpdatePassword");
        this.view.forceLayout();
     }
  },
  timerFun : function(sec){   
        if(sec === 0){
          this.interval = 59;
          this.resetSecureCodeUI();          
        }
        var text = sec < 10 ? `0${sec}`:`${sec}`;
        let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
        str = str.replace("${text}", text);
        this.view.lblSecureCodeTimeout.text = str;
  },
  resetSecureCodeUI : function(){
    this.view.flxSecureCodePin.setVisibility(false);
    this.view.flxSecureCodeConfirmation.setVisibility(false);
    this.view.flxEnableSecureCode.setVisibility(false);
    this.view.lblSecureCodeText.text = "";
    this.view.tbxOtpEnterPin.text = "";
    try{
      kony.timer.cancel(this.timer);
    }catch(e){
      //Don't do anything
    }
    this.interval = 59;
    let str = kony.i18n.getLocalizedString("i18n.hid.mb.fundTransfer.codeDisplayCountdown");
    str = str.replace("${text}", this.interval);
    this.view.lblSecureCodeTimeout.text = str;
  },
  // checks for internet availability
  checkIfNetworkIsAvailable : function() {
    var options = {
      "requestWithPermission" : true
    };
    return kony.net.isNetworkAvailable(constants.NETWORK_TYPE_ANY, options);
  },
  /*
  Scan And Approve login flow
  */
  flxScanToApprove_onTouchStart : function(){
    let networkStatus = this.checkIfNetworkIsAvailable();
    if(networkStatus === true){
      let navigateToForm = new kony.mvc.Navigation("frmScanQRForApprove");
      var username=this.username;
      var navObj = {
        "username" : username,
        "mode" : "OTP",
        "form" : "frmBankDashboard",
      }
      navigateToForm.navigate(navObj);
    }else{
      alert(kony.i18n.getLocalizedString("i18n.hid.mb.activation.internetOfflineRetry"));
      kony.print(`The internet connection appears to be offline. Do you want to retry?`);
    }
  },

  //Direct Client Signature

    resetDCSUI: function(){
        this.view.rbtnDCSOption.masterData = [
            ["1", "Login"],
            ["2", "Transaction"]
        ];
        this.dcsSelectedValue = "";
        this.txMessage = "",
        this.keyMode = "",
        this.view.flxDirectClientSignature.setVisibility(false);
        this.view.flxGenerateAuthenticationRequest.setVisibility(true);
        this.view.flxDirectClientSignatureDCS.setVisibility(false);
        this.view.flxPassword.setVisibility(false);
        this.view.flxLoadingDCS.setVisibility(false);
        this.view.lblDCSAlertMessage.text = "";
        this.view.tbxMessage.text = "";
        this.view.tbxPassword.text = "";
        this.view.lblErrorPIN.text = "";
        this.view.lblErrorGAR.text = "";
        this.view.lblErrorPIN.setVisibility(false);
        this.view.rbtnDCSOption.selectedKey = "1";
        this.view.flxDCSAlertUI.setVisibility(false);
        this.view.forceLayout();
    },
    btnYesDCS_onClick : function(){
        if(this.view.tbxMessage.text === "" || this.view.tbxMessage.text === null){
            this.view.lblErrorGAR.setVisibility(true);
            this.view.lblErrorGAR.text = "Please enter request message";
            this.view.tbxMessage.text = "";
            this.view.forceLayout();
            return;
        }else{
            this.txMessage = this.view.tbxMessage.text;
            kony.print("ApproveSDK --> btnYesDCS_onClick: " + this.txMessage);
        }
        var selectedValue = this.view.rbtnDCSOption.selectedKeyValue[1];
        kony.print(`ApproveSDK --> selectedOption: ${JSON.stringify(selectedValue)}`);
        if(selectedValue === "Login"){
            this.dcsSelectedValue = selectedValue;
            this.keyMode = "pkp";
            kony.print("ApproveSDK --> selectedOption is Login and keyMode: " + this.keyMode);
        }
        else if(selectedValue === "Transaction"){
            this.dcsSelectedValue = selectedValue;
            this.keyMode = "skp";
            kony.print("ApproveSDK --> selectedOption is Transaction and keyMode: " + this.keyMode);
        }else{
            kony.print("ApproveSDK --> selectedOption is not valid");
        }
        this.view.MobileApproveSDK.directClientSignature(this.txMessage, this.keyMode);
        this.view.flxLoadingDCS.setVisibility(true);
        this.view.forceLayout();
        
    },

    generateEventCallback : function(eventTag, eventMessage){
        kony.print("ApproveSDK --> generateCallback eventTag: " + eventTag + " and eventMessage: " + eventMessage);
        this.view.flxLoadingDCS.setVisibility(false);
        this.view.forceLayout();
        if(eventTag === "success"){
            kony.print("ApproveSDK --> generateCallback eventTag: " + eventTag);
            if (typeof eventMessage === "string") {
                try {
                    eventMessage = JSON.parse(eventMessage);
                } catch(e) {
                    kony.print("ApproveSDK --> JSON parsing failed: " + e.message);
                    this.view.lblErrorGAR.setVisibility(true);
                    this.view.lblErrorGAR.text = "Invalid data received.";
                    return;
                }
            }
            var transaction = eventMessage.transactionPayload || eventMessage.transaction;
            kony.print("ApproveSDK --> generateCallback value: " + transaction);
            this.view.flxGenerateAuthenticationRequest.setVisibility(false);
            this.view.lblDCSDetail.text = `You're about to sign a ${this.dcsSelectedValue} request.`;
            this.view.lblDCSMessage.text = `Message: ${this.txMessage}`;
            this.view.flxDirectClientSignatureDCS.setVisibility(true);
            this.view.forceLayout();
            this.txMessage = transaction;
            kony.print("ApproveSDK --> Transaction Message Value: " + this.txMessage);
        }else{
            this.view.lblErrorGAR.setVisibility(true);
            this.view.lblErrorGAR.text = "Something went wrong. Please try again.";
            this.view.tbxMessage.text = "";
            this.view.forceLayout();
        } 
    },

    btnSignDCS_onClick : function(){
        kony.print("ApproveSDK --> btnSignDCS_onClick called");
        var isEnabled = this.view.MobileApproveSDK.checkBioAvailablityPublic(this.username);
        this.view.flxLoadingDCS.setVisibility(true);
        this.view.forceLayout();
        if(isEnabled){
            kony.print("ApproveSDK --> btnSignDCS_onClick isEnabled: " + isEnabled);
            kony.print("ApproveSDK --> btnSignDCS_onClick txMessage: " + this.txMessage);
            // this.view.MobileApproveSDK.setNotificationStatus(this.txMessage,"approve","");
            this.view.MobileApproveSDK.directClientSignatureWithStatus("approve", "", isEnabled);
            this.view.flxPassword.setVisibility(true);
            this.view.forceLayout();
        }
        else{
            this.view.flxLoadingDCS.setVisibility(false);
            this.view.flxPassword.setVisibility(true);
            this.view.forceLayout();
        }
    },

    dcsEventCallback: function(eventTag, eventMessage ){
        this.view.flxLoadingDCS.setVisibility(true);
        this.view.forceLayout();
        kony.print("ApproveSDK ----> dcsEventCallback eventTag: " + eventTag + " eventMessage: " + eventMessage);
        if (eventTag == "TransactionStatus"){
            //alert flex changes
            this.view.lblDCSAlertMessage.text = "Request Signed Successfully";
            var result = "";
            // var result = JSON.parse(eventMessage);
            if (typeof eventMessage === "string") {
                try {
                    result = JSON.parse(eventMessage);
                } catch(e) {
                    kony.print("ApproveSDK --> JSON parsing failed: " + e.message);
                    this.view.lblErrorGAR.setVisibility(true);
                    this.view.lblErrorGAR.text = "Invalid data received.";
                    return;
                }
            }
            kony.print("ApproveSDK --> dcsEventCallback result: " + result);
            kony.print("ApproveSDK --> dcsEventCallback eventMessage status: " + result.status);
            kony.print("ApproveSDK --> dcsEventCallback eventMessage requestId: " + result.requestId);
            kony.print("ApproveSDK --> dcsEventCallback eventMessage idToken: " + result.idToken);
            this.view.flxDCSAlertUIButtons.setVisibility(false);
            this.view.flxDCSAlertUI.height = "20%";
            this.view.flxLoadingDCS.setVisibility(false);
            this.view.flxPassword.setVisibility(false);
            this.view.flxDCSAlertUI.setVisibility(true);
            this.view.flxDirectClientSignatureDCS.setVisibility(false);
            this.view.flxGenerateAuthenticationRequest.setVisibility(false);
            this.view.forceLayout();
            kony.print("ApproveSDK ----> dcsEventCallback Success");
            let randomTimer = Math.floor(Math.random()*1000);
            this.timer = `timer${randomTimer}`;
            kony.timer.schedule(this.timer,()=> this.resetDCSUI(false),2,false);
            return;
        }else if(eventTag.includes("Exception")){
            if(eventTag == "FingerprintAuthenticationRequiredException"){
                this.view.flxLoadingDCS.setVisibility(false);
                this.view.flxPassword.setVisibility(true);
                this.view.forceLayout();
                return;
            }else if(eventTag == "AuthenticationException"){
                kony.print("ApproveSDK --> dcsEventCallback eventMessage: "+eventMessage);
                if(eventMessage == "Password is incorrect"){
                    this.view.lblErrorPIN.text = eventMessage;
                    this.view.lblErrorPIN.setVisibility(true);
                    this.view.tbxPassword.text = "";
                    this.view.flxLoadingDCS.setVisibility(false);
                    this.view.forceLayout();
                }
            }else{
                this.view.flxLoadingDCS.setVisibility(false);
                this.view.flxPassword.setVisibility(false);
                this.view.flxDirectClientSignatureDCS.setVisibility(false);
                this.view.flxGenerateAuthenticationRequest.setVisibility(false);
                this.view.lblDCSAlertMessage.text = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
                this.view.flxDCSAlertUI.setVisibility(true);
                this.view.forceLayout();
                kony.print("ApproveSDK ----> dcsEventCallback Something went Wrong!! Please try again.");
                return;
            }   
        }
        this.view.flxPassword.setVisibility(true);
    },

    btnSubmitPassword_onClick : function(){
        kony.print("ApproveSDK --> Password Clicked");
        this.view.lblErrorPIN.setVisibility(false);
        if(this.view.tbxPassword.text == "" || this.view.tbxPassword.text == null  || this.view.tbxPassword.text == undefined){
            this.view.lblErrorPIN.text = this.frmConstants.PIN_EMPTY;
            this.view.flxErrorPin.setVisibility(true);
            this.view.forceLayout();
            return;
        }
        this.view.flxLoadingDCS.setVisibility(true);
        var pin = this.view.tbxPassword.text;
        // this.view.MobileApproveSDK.setNotificationStatus(txMessage, "approve", pin);
        this.view.MobileApproveSDK.directClientSignatureWithStatus("approve", pin, false);
    },

    btnDiscardDCS_onClick : function (){
        this.view.tbxPassword.text = "";
        this.view.tbxMessage.text = "";
        this.view.lblErrorGAR.setVisibility(false);
        this.view.lblErrorGAR.text = "Error";
        this.view.flxLoadingDCS.setVisibility(false);
        this.view.flxGenerateAuthenticationRequest.setVisibility(true);
        this.view.flxDirectClientSignatureDCS.setVisibility(false);
        this.view.flxDCSAlertUI.setVisibility(false);
        this.view.flxPassword.setVisibility(false);
        this.view.flxDirectClientSignature.setVisibility(false);
        this.resetDCSUI();
        this.view.forceLayout();
    },

    //Friendly Name

    imgEdit_onTouchEnd:function(){
        this.view.tbxFriendlyName.enable = true;
        var getFriendlyName = this.view.MobileApproveSDK.getContainerFriendlyName();
        kony.print("Approve SDK --> imgEdit_onTouchEnd getContainerFriendlyName: "+getFriendlyName);

        this.view.tbxFriendlyName.setFocus(true);
        this.view.imgEdit.setVisibility(false);
        this.view.flxEditNameOkCancel.setVisibility(true);
        this.view.forceLayout();
    },

  imgEditNameOk_onTouchEnd:function(){
    var setFriendlyName = this.view.tbxFriendlyName.text;
    var username = this.username;
    kony.print("Approve SDK --> imgEditNameOk_onTouchEnd setFriendlyName: "+setFriendlyName);
    if(setFriendlyName == "" || setFriendlyName == " "){
        alert("Please enter the name !!");
    }else if(setFriendlyName == this.username){
        alert("Please enter a different name!!");
        kony.print("Approve SDK --> setFriendlyName: "+setFriendlyName);
    }else{
        kony.print("Approve SDK --> setFriendlyName: "+setFriendlyName);
        this.view.MobileApproveSDK.setContainerFriendlyName(username, setFriendlyName);
    }
    this.view.tbxFriendlyName.setFocus(false);
    var getFriendlyName = this.view.MobileApproveSDK.getContainerFriendlyName();
    kony.print("Approve SDK --> imgEditNameOk_onTouchEnd getContainerFriendlyName: "+getFriendlyName);
    this.view.tbxFriendlyName.text = setFriendlyName;
    this.view.tbxFriendlyName.enable = false;
    this.view.tbxFriendlyName.setFocus(false);
    this.view.imgEdit.setVisibility(true);
    this.view.flxEditNameOkCancel.setVisibility(false);
    this.view.forceLayout();
  },

  imgEditNameCancel_onTouchEnd:function(){
    let friendlyName = this.view.MobileApproveSDK.getContainerFriendlyName();
    this.view.tbxFriendlyName.text = friendlyName;
    this.view.tbxFriendlyName.enable = false;
    this.view.tbxFriendlyName.setFocus(false);
    this.view.imgEdit.setVisibility(true);
    this.view.flxEditNameOkCancel.setVisibility(false);
    this.view.forceLayout();
  },
 
  setNameCB: function(eventType, eventCode){
    kony.print("ApproveSDK --> setNameCB eventType: "+ eventType + " and eventCode:" + eventCode);
    if (eventCode == "success"){
        //Success Screen
        // this.friendlyName = this.nativeController.getContainerFriendlyName();
        kony.print("ApproveSDK --> setNameCB friendlyName: "+this.friendlyName);
        this.view.tbxFriendlyName.enable = false;
        this.view.tbxFriendlyName.setFocus(false);
        this.view.imgEdit.setVisibility(true);
        this.view.flxEditNameOkCancel.setVisibility(false);
        this.view.forceLayout();
        var getFriendlyName = this.view.MobileApproveSDK.getContainerFriendlyName();
        kony.print("Approve SDK --> getContainerFriendlyName: "+getFriendlyName);
        this.view.tbxFriendlyName.text = getFriendlyName;

    }else if(eventCode == 0){
        //InternalException
        this.view.lblErrorRenameContainer.text  = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
    }else if(eventCode == 200){
        //UnsupportedDeviceException
        this.view.lblErrorRenameContainer.text  = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
    }else if(eventCode == 106){
        //LostCredentialsException
        this.view.lblErrorRenameContainer.text  = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
    }else if(eventCode == 3){
        //InvalidArgument
        this.view.lblErrorRenameContainer.text  = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
    }else{
        //Exception
        this.view.lblErrorRenameContainer.text  = kony.i18n.getLocalizedString("i18n.hid.mb.activation.genericError");
    }
  },

});
