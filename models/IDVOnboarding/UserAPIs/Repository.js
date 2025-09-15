define([], function(){
	var BaseRepository = kony.mvc.Data.BaseRepository;

	//Create the Repository Class
	function UserAPIsRepository(modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource) {
		BaseRepository.call(this, modelDefinition, config, defaultAppMode, dataSourceFactory, injectedDataSource);
	};

	//Setting BaseRepository as Parent to this Repository
	UserAPIsRepository.prototype = Object.create(BaseRepository.prototype);
	UserAPIsRepository.prototype.constructor = UserAPIsRepository;

	//For Operation 'searchAPI' with service id 'SearchUser4786'
	UserAPIsRepository.prototype.searchAPI = function(params, onCompletion){
		return UserAPIsRepository.prototype.customVerb('searchAPI', params, onCompletion);
	};

	return UserAPIsRepository;
})