define({ 
  username : "",
  isRMS : false,
  init : function(){
    this.view.ApproveNotificationMobileSDK.onUpdatePasswordCB = this.onUpdatePasswordCB;
    this.view.FundTransfer.onSuccess = this.navigateToDashBoard;
    this.view.Demoheader.imgLogout.onTouchStart = this.navigateToDashBoard;
    this.view.FundTransfer.showLoading = this.onShowLoading;
    this.view.FundTransfer.onPasswordPrompt = this.onPasswordPrompt;
    this.view.FundTransfer.onConfirmationPrompt = status => {
    const osName = kony.os.deviceInfo().name.toLocaleLowerCase();
    const widgetHeight = osName == "android" ? "150%" : "150%";
    if(status){
        this.view.FundTransfer.height = widgetHeight;
      }else{
        this.view.FundTransfer.height = "92%"
      }
      this.view.forceLayout()
    }
    this.view.postShow = this.postShow;
    this.view.onDeviceBack = () => {
        this.navigateToDashBoard();
    };
  },
  onNavigate : function(intent){
    //alert(JSON.stringify(intent));
    const osName = kony.os.deviceInfo().name.toLocaleLowerCase();
    const widgetHeight = osName == "android" ? "150%" : "150%";
    if(intent){
      this.username = intent.username
      this.view.FundTransfer.username = this.username;
      if("isRMS" in intent){
        this.isRMS = true;
        this.view.FundTransfer.height = widgetHeight;
      }else{
        this.view.FundTransfer.height = "92%";
        this.isRMS = false;
      }
      kony.print("Transfer Username ---> " + this.username);
      this.mode = intent.mode;
      this.isPostLogin = (intent.isPostLogin)? intent.isPostLogin : false;
      if(intent.mode == "OTP"){
        this.view.FundTransfer.isRMS = false;
      }else{
        this.view.FundTransfer.isRMS = this.isRMS;
      }
      this.view.FundTransfer.mode = this.mode;
    }
  },
  postShow : function(){
  },
  onShowLoading : function(visible){
     if(visible){
        this.view.onDeviceBack = () => {
           //do Nothing
        };
     }else{
       this.view.onDeviceBack = () => {
          this.navigateToDashBoard();
       };
     }
  },
  onPasswordPrompt : function(visible){
    if(visible){
        this.view.onDeviceBack = () => {
           //do Nothing
        };
     }else{
       this.view.onDeviceBack = () => {
          this.navigateToDashBoard();
       };
     }
  },
  onUpdatePasswordCB : function(response){
    kony.print(`ApproveSDK--> In onUpdatePasswordCB for frmTransferController`);
    if(response == "success"){
      this.view.FundTransfer.resetUI();
      this.view.flxMain.setVisibility(true);
      this.view.forceLayout();
    }  
  },
  navigateToDashBoard : function(){
    //alert("Navigating");
    var username = this.username;
    var intent = {
      "username" : username
    }
    this.view.FundTransfer.resetUI();
    let form = (this.isPostLogin !== true && this.mode =="OTP")? "frmPreLoginDashboard" : "frmBankDashboard";
    var dashboard = new kony.mvc.Navigation(form);
    dashboard.navigate(intent);
  }
});