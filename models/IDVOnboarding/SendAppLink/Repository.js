define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function SendAppLinkRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	SendAppLinkRepository.prototype = Object.create(BaseRepository.prototype);
	SendAppLinkRepository.prototype.constructor = SendAppLinkRepository;

	//For Operation 'sendAppLinkViaEmail' with service id 'sendAppLink4265'
	SendAppLinkRepository.prototype.sendAppLinkViaEmail = function(params, onCompletion){
		return SendAppLinkRepository.prototype.customVerb('sendAppLinkViaEmail', params, onCompletion);
	};

	//For Operation 'sendAppLinkViaSMS' with service id 'sendAppLink4102'
	SendAppLinkRepository.prototype.sendAppLinkViaSMS = function(params, onCompletion){
		return SendAppLinkRepository.prototype.customVerb('sendAppLinkViaSMS', params, onCompletion);
	};

	return SendAppLinkRepository;
})