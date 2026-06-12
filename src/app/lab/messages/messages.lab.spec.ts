// describe("2-message component testing:", () => {

//     it("expect component template to be empty", () => {
//         //Note: there is @if"messageService.messages.length" in line 1 in template
//     })
//     it("then expect div.msg to have the messages after setting it", () => { })
// })
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';

describe("2-message component testing:", () => {

  let fixture: ComponentFixture<MessagesForLab>;
  let compiled: HTMLElement;
  let messageService: MessageService;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ MessagesForLab ],          // ← NOT standalone: use declarations
      providers:    [ provideZonelessChangeDetection(), MessageService ],
    });

    fixture        = TestBed.createComponent(MessagesForLab);
    compiled       = fixture.nativeElement as HTMLElement;
    messageService = TestBed.inject(MessageService);

    await fixture.whenStable();
  });

  it("expect component template to be empty", async () => {
    expect(messageService.messages.length).toBe(0);

    const container = compiled.querySelector('#container');
    expect(container).toBeNull();
  });

  it("then expect div.msg to have the messages after setting it", async () => {
    messageService.add('Hello World');
    messageService.add('Second message');

    await fixture.whenStable();
    fixture.detectChanges();

    const container = compiled.querySelector('#container');
    expect(container).not.toBeNull();

    const msgDivs = compiled.querySelectorAll('div.msg');
    expect(msgDivs.length).toBe(2);
    expect(msgDivs[0].textContent?.trim()).toBe('Hello World');
    expect(msgDivs[1].textContent?.trim()).toBe('Second message');
  });

});