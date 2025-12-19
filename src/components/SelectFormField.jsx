import {
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "container/Form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "container/Select";
import { useTranslation } from "react-i18next";

export const SelectFormField = ({ fieldInfo, form }) => {
	const { t } = useTranslation();

	if (!fieldInfo.options) return null;

	return (
		<FormField
			key={fieldInfo.name}
			control={form.control}
			name={fieldInfo.name}
			rules={fieldInfo.rules}
			render={({ field }) => {
				const onChange = (value) => {
					field.onChange(value);
					fieldInfo.onChange?.(value);
				};
				const { error } = form.getFieldState(fieldInfo.name);
				return (
					<FormItem className={fieldInfo.className}>
						<FormLabel>
							<b>{t(fieldInfo.label)}</b>
						</FormLabel>
						<Select
							onValueChange={onChange}
							defaultValue={field.value}
							disabled={fieldInfo.disabled}
						>
							<FormControl>
								<SelectTrigger>
									<SelectValue placeholder={t(fieldInfo.placeholder)} />
								</SelectTrigger>
							</FormControl>
							<SelectContent>
								{fieldInfo.options.map((item) => (
									<SelectItem key={item.value} value={item.value}>
										{item.text}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{error?.message && <FormMessage>{t(error.message)}</FormMessage>}
						{fieldInfo.description && (
							<FormDescription>{t(fieldInfo.description)}</FormDescription>
						)}
					</FormItem>
				);
			}}
		/>
	);
};
