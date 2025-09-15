define({ 
  
  //Type your controller code here 
  contexts : ["bankdashbardpage", "MainPage"],
  username : "",
  multiStatus: "",
  preShow : function(){
    //this.view.MobileApproveSDK.initiate();
    this.view.MobileApproveSDK.onSuccessCB = this.onSuccessCB;
    this.view.MobileApproveSDK.onLoginFlow = this.onLoginFlow;
  },

  init : function(){
    this.view.btnActivationCode.onClick = this.btnActivationCode_onClick;
    this.view.btnQRCode.onClick = this.btnQRCode_onClick;
    this.view.onDeviceBack = () => {
      //do Nothing
    };
  },
  
  onNavigate : function(intent){
    if(intent && intent.hasOwnProperty("ActivationFlow")){
      kony.print("ApproveSDK ---> Explicit ActivationFlow has been called");
      this.view.MobileApproveSDK.changeUIMode("ActivationCode");

    }else if(intent && intent.hasOwnProperty("QRFlow")){
      kony.print("ApproveSDK ---> Explicit QRFlow has been called");
      this.view.MobileApproveSDK.changeUIMode("QRCode"); 

    }else if(intent && intent.hasOwnProperty("multiLoginStatus")){
        kony.print("ApproveSDK ---> multiLoginStatus: " + intent["multiLoginStatus"]);
        this.multiStatus = intent["multiLoginStatus"];
        this.view.flxOnboarding.setVisibility(true);
        this.view.MobileApproveSDK.setVisibility(false);

    }else if(intent){
      if (intent.hasOwnProperty("username")){
        this.username = intent.username;
      }
      this.view.MobileApproveSDK.initiate();     
      /* Multi login flow: 
       1. Have this line only inside this block: this.view.MobileApproveSDK.changeUIMode("ActivationCode"); 
       2. Comment this: this.view.MobileApproveSDK.initiate();       
      */
    }else{
      this.view.flxOnboarding.setVisibility(true);
      this.view.MobileApproveSDK.setVisibility(false);
    }
  },

  btnActivationCode_onClick : function(){
    this.view.MobileApproveSDK.provisionMode = "ACTIVATION_CODE";
    this.view.flxOnboarding.setVisibility(false);
    this.view.MobileApproveSDK.setVisibility(true);
    if(this.multiStatus){
        this.view.MobileApproveSDK.initMultiLoginRegisterFlow(this.multiStatus);
    }else{
        this.view.MobileApproveSDK.initiate();
    }    
  },
  btnQRCode_onClick : function(){
    this.view.MobileApproveSDK.provisionMode = "QR_CODE"
    this.view.flxOnboarding.setVisibility(false);
    this.view.MobileApproveSDK.setVisibility(true);
    if(this.multiStatus){
        this.view.MobileApproveSDK.initMultiLoginRegisterFlow(this.multiStatus);
    }else{
        this.view.MobileApproveSDK.initiate();
    }   
  },
  onSuccessCB : function(){
    this.username = this.view.MobileApproveSDK.getUsername();
    var deviceId = this.view.MobileApproveSDK.getDeviceProperty();
    var frmAccounts = new kony.mvc.Navigation("frmBankDashboard");
    if (this.username == ""){
        this.username =  this.view.MobileApproveSDK.getUsername();
    }
    //alert("Frmstartcontroller --> "+ this.username);
    kony.print("ApproveSDK --> frmStartController username: "+ this.username);
    var navObj = {
      "username" : this.username,
      "deviceId" : deviceId
    }
    frmAccounts.navigate(navObj);
    
  },
  
  onLoginFlow : function(){
     this.view.onDeviceBack = () =>{
        kony.application.exit();
     }
  }
});