import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
	apiKey: 'AIzaSyBHFGyf9vLUM1uE6CoH_jZLIZ4MNBKLBJ4',
	authDomain: 'todos-bfcd4.firebaseapp.com',
	projectId: 'todos-bfcd4',
	storageBucket: 'todos-bfcd4.firebasestorage.app',
	messagingSenderId: '975544548671',
	appId: '1:975544548671:web:6a59e24a329c09bb1ca78a',
	databaseURL:
		'https://todos-bfcd4-default-rtdb.europe-west1.firebasedatabase.app/',
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
