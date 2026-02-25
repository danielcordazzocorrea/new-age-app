import AsyncStorage from "@react-native-async-storage/async-storage"

const ITEMS_STORAGE_KEY = "@budget:itens"

export type ItemStorageType = {
    id: string
    name: string
    symbol: string
    quantity: number
    price: number
    total: number
}

export async function get(): Promise<ItemStorageType[]> {
    try {
        const data  = await AsyncStorage.getItem(ITEMS_STORAGE_KEY)
        return data ? JSON.parse(data) : []
    } catch (error) {
        throw error
    }
}

export async function save(items: ItemStorageType[]) {
    try {
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
        throw error;
    }
}

export async function add(item: ItemStorageType) {
    try {
        const items = await get();
        const itemsUpdated = [...items, item];
        await save(itemsUpdated);
    } catch (error) {
        throw error;
    }
}

async function remove(id: string) {
    try{
        const response = await get()
        const updated = response.filter(item => item.id !== id)
        save(updated)
    } catch (error){
        throw error
    }

}

export const ItemStorage = {
    get,
    add,
    remove,
}