/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"active": "active",
		"externalId": "externalId",
		"filter": "filter",
		"totalResults": "totalResults",
		"userId": "userId",
		"userattributes": "userattributes",
		"uuid": "uuid",
	};

	Object.freeze(mappings);

	var typings = {
		"active": "string",
		"externalId": "string",
		"filter": "string",
		"totalResults": "string",
		"userId": "string",
		"userattributes": "string",
		"uuid": "string",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"externalId",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "IDVOnboarding",
		tableName: "UserAPIs"
	};

	Object.freeze(config);

	return config;
})