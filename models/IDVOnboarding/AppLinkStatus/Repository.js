define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function AppLinkStatusRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	AppLinkStatusRepository.prototype = Object.create(BaseRepository.prototype);
	AppLinkStatusRepository.prototype.constructor = AppLinkStatusRepository;

	//For Operation 'getStatus' with service id 'getAppLinkStatus7460'
	AppLinkStatusRepository.prototype.getStatus = function(params, onCompletion){
		return AppLinkStatusRepository.prototype.customVerb('getStatus', params, onCompletion);
	};

	return AppLinkStatusRepository;
})