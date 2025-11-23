import Team from '../team.js';
import Character from '../character.js';

describe('Team', () => {
    let team;
    let character1;
    let character2;

    beforeEach(() => {
        team = new Team();
        character1 = new Character('Персонаж1');
        character2 = new Character('Персонаж2');
    });

    test('добавляет персонажа в команду', () => {
        team.add(character1);
        expect(team.members.has(character1)).toBe(true);
    });

    test('выбрасывает ошибку при добавлении дубликата', () => {
        team.add(character1);
        expect(() => {
            team.add(character1);
        }).toThrow('Персонаж уже в команде');
    });

    test('добавляет нескольких персонажей без ошибок и без дубликатов', () => {
        team.addAll(character1, character2, character1);
        const membersArray = Array.from(team.members);
        expect(membersArray.length).toBe(2);
        expect(membersArray).toContain(character1);
        expect(membersArray).toContain(character2);
    });

    test('корректно возвращает массив персонажей', () => {
        team.addAll(character1, character2);
        const membersArray = team.toArray();
        expect(Array.isArray(membersArray)).toBe(true);
        expect(membersArray.length).toBe(2);
        expect(membersArray).toContain(character1);
        expect(membersArray).toContain(character2);
    });
});
