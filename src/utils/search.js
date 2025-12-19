import { fieldGetter } from "container/fieldGetter";

export const onSearch = (array, searchString = "", searchFields) => {
	if (!array) return [];

	if (!searchString) return array;

	if (searchFields?.length)
		return array.filter((item) =>
			searchFields.some((fieldName) =>
				fieldGetter(item, fieldName)
					?.toString()
					.toLowerCase()
					.includes(searchString.toLowerCase()),
			),
		);

	return onSearch(array, searchString, Object.keys(array[0]));
};
