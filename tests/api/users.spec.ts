import { test, expect } from '@playwright/test';

test('get /users renvoie 10 utilisateurs', { tag: '@api' }, async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');

    expect(response.status()).toBe(200);

    const users = await response.json();
    expect(users.length).toBe(10);
    expect(users).toHaveLength(10);
    expect(users[0].name).toBe('Leanne Graham');

});


test('get /users/1 renvoie du 1er utilisateur', { tag: '@api' }, async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  
    expect(response.status()).toBe(200);
  
    
    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.username).toBe('Bret');

});

test('post /posts crée un post', { tag: '@api' }, async ({request}) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: { title: 'Bonjour', body: 'Mon premier post', userId: 1 },
    });
    expect(response.status()).toBe(201);
    const post = await response.json();
    expect(post.title).toBe('Bonjour');
    expect(post.body).toBe('Mon premier post');
    expect(post.userId).toBe(1);
    
});
        
test('get /albums renvoie 100 albums', { tag: '@api' }, async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/albums');

    expect(response.status()).toBe(200);

    const albums = await response.json();
    expect(albums.length).toBe(100);
    expect(albums).toHaveLength(100);
    expect(albums[15].title).toBe('voluptatem aut maxime inventore autem magnam atque repellat');
    expect(albums[1].id).toBe(2);

});
