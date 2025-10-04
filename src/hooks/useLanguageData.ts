import {
	callCreateLanguage,
	callDeleteLanguage,
	callGetLanguageByCode,
	callGetLanguageById,
	callGetLanguageByName,
	callGetLanguages,
	callUpdateLanguage,
} from '@/services/language.service';
import { APIResult } from '@/types/api-result';
import { Language } from '@/types/language';
import { useMemo } from 'react';

export const useLanguageData = () => {
	const getLanguages = async (): Promise<APIResult<Language[]>> => {
		return await callGetLanguages();
	};

	const getLanguageById = async (
		id: number
	): Promise<APIResult<Language>> => {
		return await callGetLanguageById(id);
	};

	const createLanguage = async (
		Language: Partial<Language>
	): Promise<APIResult<Language>> => {
		return await callCreateLanguage(Language);
	};

	const updateLanguage = async (
		id: number,
		Language: Partial<Language>
	): Promise<APIResult<Language>> => {
		return await callUpdateLanguage(id, Language);
	};

	const deleteLanguage = async (id: number): Promise<APIResult> => {
		return await callDeleteLanguage(id);
	};

	const getLanguageByName = async (
		name: string
	): Promise<APIResult<Language>> => {
		return await callGetLanguageByName(name);
	};

	const getLanguageByCode = async (
		code: string
	): Promise<APIResult<Language>> => {
		return await callGetLanguageByCode(code);
	};

	return useMemo(
		() => ({
			getLanguages,
			getLanguageById,
			getLanguageByName,
			getLanguageByCode,
			createLanguage,
			updateLanguage,
			deleteLanguage,
		}),
		[]
	);
};
