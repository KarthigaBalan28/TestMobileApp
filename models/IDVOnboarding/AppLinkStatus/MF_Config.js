/*
    This is an auto generated file and any modifications to it may result in corrupted data.
*/
define([], function() {
	var mappings = {
		"uuid": "uuid",
		"appStatus": "appStatus",
	};

	Object.freeze(mappings);

	var typings = {
		"uuid": "string",
		"appStatus": "boolean",
	}

	Object.freeze(typings);

	var primaryKeys = [
					"uuid",
	];

	Object.freeze(primaryKeys);

	var config = {
		mappings: mappings,
		typings: typings,
		primaryKeys: primaryKeys,
		serviceName: "IDVOnboarding",
		tableName: "AppLinkStatus"
	};

	Object.freeze(config);

	return config;
})